/* eslint-disable no-unused-vars */
import { bytesToHex, hexToBytes } from "@noble/hashes/utils"
import * as nip19 from "nostr-tools/nip19"
import { Relay, SimplePool } from "nostr-tools/pool"
import { finalizeEvent, generateSecretKey, getPublicKey } from "nostr-tools/pure"

class NostrPool {
  constructor(options = {}) {
    this.pool = new SimplePool(options.poolOptions || {})
    this.relays = [] // 中继服务器列表
    this.subscriptions = new Map() // 订阅管理
    this.connectionStatus = new Map() // 连接状态管理
    this.reconnectAttempts = new Map() // 重连尝试次数
    this.maxReconnectAttempts = options.maxReconnectAttempts || 5
    this.reconnectInterval = options.reconnectInterval || 5000
    this.defaultTimeout = options.timeout || 30000
    this.relayInstances = new Map() // 存储中继实例
    this.debug = options.debug || false

    // 健康检查相关
    this.healthCheckInterval = options.healthCheckInterval || 60000 // 默认1分钟检查一次
    this.healthCheckTimer = null
    this.isHealthCheckEnabled = options.enableHealthCheck !== false // 默认启用健康检查

    // 注册进程退出处理
    if (typeof process !== "undefined" && process.on) {
      process.on("SIGINT", this._handleProcessExit.bind(this))
      process.on("SIGTERM", this._handleProcessExit.bind(this))
      process.on("exit", this._handleProcessExit.bind(this))
    }
  }

  // 处理进程退出
  _handleProcessExit() {
    this.log("info", "进程退出，清理资源...")
    this.stopHealthCheck()
    this.disconnect()
  }

  // 日志方法
  log(level, ...args) {
    if (this.debug || level === "error") {
      console[level](...args)
    }
  }

  // 生成密钥对
  static generateKeyPair() {
    const sk = generateSecretKey()
    const pk = getPublicKey(sk)
    return {
      privateKey: nip19.nsecEncode(sk),
      publicKey: nip19.npubEncode(pk),
      secretKeyHex: bytesToHex(sk),
      publicKeyHex: bytesToHex(pk),
    }
  }

  // 构建并签名事件
  static buildEvent(kind, content, privateKey, tags = []) {
    let sk
    try {
      if (privateKey.startsWith("nsec")) {
        const decoded = nip19.decode(privateKey)
        sk = decoded.data
      }
      else {
        sk = hexToBytes(privateKey)
      }

      const eventTemplate = {
        kind,
        created_at: Math.floor(Date.now() / 1000),
        tags,
        content,
      }

      return finalizeEvent(eventTemplate, sk)
    }
    catch (error) {
      throw new Error(`构建事件失败: ${error.message}`)
    }
  }

  // 监控单个中继连接状态
  async _monitorRelayConnection(relayUrl) {
    try {
      // 如果已经有实例，先关闭
      if (this.relayInstances.has(relayUrl)) {
        const existingRelay = this.relayInstances.get(relayUrl)
        if (existingRelay.status === 1) {
          // 1 = OPEN
          return existingRelay
        }
        // 如果连接已关闭，尝试重新连接
        existingRelay.close()
        this.relayInstances.delete(relayUrl)
      }

      const relay = await Relay.connect(relayUrl)
      this.relayInstances.set(relayUrl, relay)

      relay.on("connect", () => {
        this.log("info", `已连接到中继: ${relayUrl}`)
        this.connectionStatus.set(relayUrl, true)
        this.reconnectAttempts.set(relayUrl, 0)
      })

      relay.on("disconnect", () => {
        this.log("warn", `与中继断开连接: ${relayUrl}`)
        this.connectionStatus.set(relayUrl, false)
        this._handleReconnect(relayUrl)
      })

      relay.on("error", (error) => {
        this.log("error", `中继错误: ${relayUrl}`, error)
        this.connectionStatus.set(relayUrl, false)
        this._handleReconnect(relayUrl)
      })

      return relay
    }
    catch (error) {
      this.log("error", `连接中继失败: ${relayUrl}`, error)
      this.connectionStatus.set(relayUrl, false)
      throw error
    }
  }

  // 处理重连逻辑
  async _handleReconnect(relayUrl) {
    const attempts = this.reconnectAttempts.get(relayUrl) || 0
    if (attempts >= this.maxReconnectAttempts) {
      this.log("error", `中继 ${relayUrl} 重连失败次数过多，停止重连`)
      return
    }

    this.reconnectAttempts.set(relayUrl, attempts + 1)
    this.log("info", `尝试重连中继 ${relayUrl}，第 ${attempts + 1} 次`)

    // 使用指数退避策略
    const delay = this.reconnectInterval * 1.5 ** attempts

    setTimeout(async () => {
      try {
        await this._monitorRelayConnection(relayUrl)
      }
      catch (error) {
        this.log("error", `重连失败: ${relayUrl}`, error)
      }
    }, delay)
  }

  // 连接中继服务器
  async connect(relayUrls) {
    if (!Array.isArray(relayUrls) || relayUrls.length === 0) {
      throw new Error("中继URL列表不能为空")
    }

    this.relays = relayUrls
    const results = await Promise.allSettled(relayUrls.map(url => this._monitorRelayConnection(url)))

    // 检查是否至少有一个中继连接成功
    const successfulConnections = results.filter(r => r.status === "fulfilled").length
    if (successfulConnections === 0) {
      this.log("error", "所有中继连接均失败")
      return false
    }

    this.log("info", `成功连接到 ${successfulConnections}/${relayUrls.length} 个中继`)

    // 启动健康检查
    if (this.isHealthCheckEnabled) {
      this.startHealthCheck()
    }

    return successfulConnections > 0
  }

  // 启动健康检查
  startHealthCheck() {
    if (this.healthCheckTimer) {
      clearInterval(this.healthCheckTimer)
    }

    this.log("info", `启动连接健康检查，间隔: ${this.healthCheckInterval}ms`)
    this.healthCheckTimer = setInterval(() => this._performHealthCheck(), this.healthCheckInterval)
  }

  // 停止健康检查
  stopHealthCheck() {
    if (this.healthCheckTimer) {
      clearInterval(this.healthCheckTimer)
      this.healthCheckTimer = null
      this.log("info", "停止连接健康检查")
    }
  }

  // 执行健康检查
  async _performHealthCheck() {
    this.log("debug", "执行连接健康检查...")

    for (const [url, relay] of this.relayInstances.entries()) {
      // 检查连接状态
      const isConnected = relay.status === 1 // 1 = OPEN

      if (!isConnected && this.connectionStatus.get(url) === true) {
        // 连接已断开但状态未更新
        this.log("warn", `健康检查: 中继 ${url} 连接已断开但状态未更新`)
        this.connectionStatus.set(url, false)
        this._handleReconnect(url)
      }
      else if (isConnected) {
        // 连接正常，可以发送一个简单的 ping 事件来验证连接活跃性
        try {
          // 这里可以实现一个简单的 ping 机制
          // 例如发送一个 kind=0 的事件或使用 NIP-15 的 ping/pong 机制
          this.log("debug", `健康检查: 中继 ${url} 连接正常`)
        }
        catch (error) {
          this.log("warn", `健康检查: 中继 ${url} 连接异常`, error)
        }
      }
    }

    // 检查是否需要重新连接已断开的中继
    for (const url of this.relays) {
      if (!this.connectionStatus.get(url) && !this.relayInstances.has(url)) {
        this.log("info", `健康检查: 尝试重新连接中继 ${url}`)
        try {
          await this._monitorRelayConnection(url)
        }
        catch (error) {
          this.log("error", `健康检查: 重新连接中继 ${url} 失败`, error)
        }
      }
    }
  }

  // 订阅消息
  subscribe(filters, options = {}) {
    if (!this.relays.length) {
      throw new Error("未连接到任何中继，请先调用 connect 方法")
    }

    // 生成唯一的订阅ID
    const subId = `sub_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

    try {
      const sub = this.pool.subscribeMany(this.relays, filters, {
        onevent(event) {
          if (options.onEvent) {
            options.onEvent(event)
          }
        },
        oneose() {
          if (options.onEose) {
            options.onEose()
          }
        },
      })

      this.subscriptions.set(subId, sub)
      return subId
    }
    catch (error) {
      this.log("error", "创建订阅失败:", error)
      throw error
    }
  }

  // 取消订阅
  unsubscribe(subId) {
    const sub = this.subscriptions.get(subId)
    if (sub) {
      sub.close()
      this.subscriptions.delete(subId)
      return true
    }
    return false
  }

  // 发送消息
  async publish(event, timeout = this.defaultTimeout) {
    if (!this.relays.length) {
      throw new Error("未连接到任何中继，请先调用 connect 方法")
    }

    try {
      const publishPromise = Promise.any(this.pool.publish(this.relays, event))
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("发送消息超时")), timeout)
      })

      const result = await Promise.race([publishPromise, timeoutPromise])
      return result
    }
    catch (error) {
      // 区分不同类型的错误
      if (error.message === "发送消息超时") {
        this.log("warn", "发送消息超时:", event)
        throw error
      }
      else if (error instanceof AggregateError) {
        this.log("error", "所有中继发送失败:", error.errors)
        throw new Error(`所有中继发送失败: ${error.errors.map(e => e.message).join(", ")}`)
      }
      else {
        this.log("error", "发送消息失败:", error)
        throw error
      }
    }
  }

  // 同步方法：接收并发送消息
  async syncMessage(filters, event, timeout = this.defaultTimeout) {
    if (!this.relays.length) {
      throw new Error("未连接到任何中继，请先调用 connect 方法")
    }

    return new Promise((resolve, reject) => {
      let subId
      let isResolved = false

      const timeoutId = setTimeout(() => {
        if (!isResolved) {
          isResolved = true
          if (subId) {
            this.unsubscribe(subId)
          }
          reject(new Error("同步消息超时"))
        }
      }, timeout)

      const cleanup = () => {
        clearTimeout(timeoutId)
        if (subId) {
          this.unsubscribe(subId)
        }
      }

      try {
        subId = this.subscribe(filters, {
          onEvent: (receivedEvent) => {
            if (!isResolved) {
              isResolved = true
              cleanup()
              resolve(receivedEvent)
            }
          },
          onEose: async () => {
            try {
              await this.publish(event)
            }
            catch (error) {
              if (!isResolved) {
                isResolved = true
                cleanup()
                reject(error)
              }
            }
          },
        })
      }
      catch (error) {
        if (!isResolved) {
          isResolved = true
          cleanup()
          reject(error)
        }
      }
    })
  }

  // 查询历史事件
  async queryEvents(filters, timeout = this.defaultTimeout) {
    if (!this.relays.length) {
      throw new Error("未连接到任何中继，请先调用 connect 方法")
    }

    try {
      const queryPromise = this.pool.querySync(this.relays, filters)
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("查询事件超时")), timeout)
      })

      return await Promise.race([queryPromise, timeoutPromise])
    }
    catch (error) {
      this.log("error", "查询事件失败:", error)
      throw error
    }
  }

  // 获取单个事件
  async getEvent(filter, timeout = this.defaultTimeout) {
    if (!this.relays.length) {
      throw new Error("未连接到任何中继，请先调用 connect 方法")
    }

    try {
      const getPromise = this.pool.get(this.relays, filter)
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("获取事件超时")), timeout)
      })

      return await Promise.race([getPromise, timeoutPromise])
    }
    catch (error) {
      this.log("error", "获取事件失败:", error)
      throw error
    }
  }

  // 获取连接状态
  getConnectionStatus() {
    return Object.fromEntries(this.connectionStatus)
  }

  // 获取连接的中继数量
  getConnectedRelaysCount() {
    let count = 0
    for (const [_, status] of this.connectionStatus) {
      if (status)
        count++
    }
    return count
  }

  // 断开连接 - 保留此方法用于资源清理，但在长连接场景下通常不主动调用
  disconnect() {
    this.stopHealthCheck()

    // 取消所有订阅
    for (const subId of this.subscriptions.keys()) {
      this.unsubscribe(subId)
    }

    // 关闭所有中继实例
    for (const [url, relay] of this.relayInstances.entries()) {
      try {
        relay.close()
      }
      catch (error) {
        this.log("warn", `关闭中继连接失败: ${url}`, error)
      }
    }

    // 清理状态
    this.relayInstances.clear()
    this.connectionStatus.clear()
    this.reconnectAttempts.clear()

    // 关闭所有连接
    this.pool.close(this.relays)

    this.log("info", "已断开所有中继连接")
  }
}

export default NostrPool
