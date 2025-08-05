const EventEmitter = require("node:events")
const { getLightningService } = require("@business/common/index")
const { sleep } = require("@business/utils/index")
const { WALLET_STATE_CODE } = require("@constants/index")
const cron = require("node-cron")

class LitdJobManager extends EventEmitter {
  constructor({ walletStateService }) {
    super()
    this.lightningService = null
    this.walletStateService = walletStateService
    this.tasks = new Map()
    this.subscriptions = new Map()
    this.currentState = null
    this.maxRetries = 3
    this.retryDelay = 3000
    this.eventListeners = new Map() // Track event listeners for cleanup
  }

  async withRetry(operation, maxRetries = this.maxRetries) {
    let lastError
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await operation()
      }
      catch (error) {
        lastError = error
        await sleep(this.retryDelay * 2 ** i)
      }
    }
    throw lastError
  }

  startStateMonitoring() {
    return this.withRetry(async () => {
      if (this.subscriptions.has("state")) {
        this.cancelSubscription("state")
      }

      const stateSubscription = this.createSubscription(
        "state",
        () => this.walletStateService.subscribeState(),
      )

      stateSubscription
        .on("data", async (state) => {
          await this.handleStateChange(state)
        })
        .on("error", (err) => {
          this.handleStateError(err)
        })

      return stateSubscription
    })
  }

  async handleStateChange(state) {
    this.currentState = state.state
    if (state.state >= WALLET_STATE_CODE.RPC_ACTIVE) {
      if (!this.lightningService) {
        this.lightningService = await getLightningService()
      }
    }
    this.emit("state_changed", state)
    if (state.state === WALLET_STATE_CODE.SERVER_ACTIVE) {
      this.startInvoiceSubscription()
    }
    else {
      this.stopInvoiceSubscription()
    }
  }

  handleStateError(err) {
    this.emit("state_error", err)
  }

  startInvoiceSubscription() {
    if (this.subscriptions.has("invoice")) {
      this.cancelSubscription("invoice")
    }

    if (this.currentState !== WALLET_STATE_CODE.SERVER_ACTIVE) {
      return
    }

    const invoiceRequest = {}

    const invoiceSubscription = this.createSubscription(
      "invoice",
      () => this.lightningService.subscribeInvoices(invoiceRequest),
    )

    invoiceSubscription
      .on("data", (invoice) => {
        this.emit("invoice_update", invoice)
      })
      .on("error", (err) => {
        this.emit("invoice_error", err)
      })

    return invoiceSubscription
  }

  stopInvoiceSubscription() {
    if (this.subscriptions.has("invoice")) {
      this.cancelSubscription("invoice")
      this.emit("invoice_stopped")
    }
  }

  createSubscription(name, subscribeFn) {
    if (this.subscriptions.has(name)) {
      throw new Error(`Subscription "${name}" already exists`)
    }

    const subscription = subscribeFn()
    if (!(subscription instanceof EventEmitter)) {
      throw new TypeError("Subscribe function must return an EventEmitter")
    }

    this.subscriptions.set(name, subscription)

    const subscriptionWrapper = {
      on: (event, listener) => {
        subscription.on(event, listener)
        // Track the listener for cleanup
        if (!this.eventListeners.has(name)) {
          this.eventListeners.set(name, new Map())
        }
        if (!this.eventListeners.get(name).has(event)) {
          this.eventListeners.get(name).set(event, [])
        }
        this.eventListeners.get(name).get(event).push(listener)
        return subscriptionWrapper
      },
      cancel: () => {
        this.cancelSubscription(name)
      },
    }

    return subscriptionWrapper
  }

  cancelSubscription(name) {
    const subscription = this.subscriptions.get(name)
    if (subscription) {
      // Remove all listeners
      if (this.eventListeners.has(name)) {
        const listeners = this.eventListeners.get(name)
        listeners.forEach((eventListeners, event) => {
          eventListeners.forEach((listener) => {
            if (typeof subscription.removeListener === "function") {
              subscription.removeListener(event, listener)
            }
            else if (typeof subscription.off === "function") {
              subscription.off(event, listener)
            }
          })
        })
        this.eventListeners.delete(name)
      }

      // Destroy subscription
      if (typeof subscription.destroy === "function") {
        subscription.destroy()
      }
      this.subscriptions.delete(name)
      this.emit("subscription_cancelled", { name })
    }
  }

  addCronTask(name, schedule, taskFn, options = {}) {
    if (this.tasks.has(name)) {
      // If task already exists, remove it first
      this.removeCronTask(name)
    }

    const task = cron.schedule(schedule, async () => {
      try {
        const result = taskFn()
        this.emit("task_success", { name, result })
        // Also emit specific success event
        this.emit(`task_success:${name}`, result)
      }
      catch (error) {
        this.emit("task_error", { name, error })
        // Also emit specific error event
        this.emit(`task_error:${name}`, error)
      }
    }, {
      scheduled: true,
      timezone: options.timezone || "UTC",
      ...options,
    })

    this.tasks.set(name, task)
    return {
      stop: () => this.removeCronTask(name),
      on: (event, listener) => {
        const eventName = this._getTaskEventName(name, event)
        this.on(eventName, listener)
        return { off: () => this.off(eventName, listener) }
      },
    }
  }

  _getTaskEventName(taskName, event) {
    return `task_${event}:${taskName}`
  }

  removeCronTask(name) {
    const task = this.tasks.get(name)
    if (task) {
      task.stop()
      this.tasks.delete(name)
      this.emit("task_removed", { name })
    }
  }

  // Override standard EventEmitter methods to track our own listeners
  on(event, listener) {
    super.on(event, listener)
    // Track internal listeners for cleanup
    if (!this.eventListeners.has("internal")) {
      this.eventListeners.set("internal", new Map())
    }
    if (!this.eventListeners.get("internal").has(event)) {
      this.eventListeners.get("internal").set(event, [])
    }
    this.eventListeners.get("internal").get(event).push(listener)
    return this
  }

  off(event, listener) {
    super.off(event, listener)
    // Remove from tracking
    if (this.eventListeners.has("internal")
      && this.eventListeners.get("internal").has(event)) {
      const listeners = this.eventListeners.get("internal").get(event)
      const index = listeners.indexOf(listener)
      if (index !== -1) {
        listeners.splice(index, 1)
      }
    }
    return this
  }

  cleanup() {
    // Stop all tasks
    this.tasks.forEach((task, name) => {
      task.stop()
      this.emit("task_removed", { name })
    })
    this.tasks.clear()

    // Cleanup all subscriptions
    this.subscriptions.forEach((sub, name) => {
      this.cancelSubscription(name)
    })
    this.subscriptions.clear()

    // Remove all internal event listeners
    if (this.eventListeners.has("internal")) {
      const internalListeners = this.eventListeners.get("internal")
      internalListeners.forEach((listeners, event) => {
        listeners.forEach((listener) => {
          super.off(event, listener)
        })
      })
    }

    // Clear all tracked listeners
    this.eventListeners.clear()

    // Reset state
    this.currentState = null

    // Emit cleanup complete event
    this.emit("cleanup_complete")
  }
}

module.exports = LitdJobManager
