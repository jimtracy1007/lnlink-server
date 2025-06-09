# RGB Lightning Node API 方法对应表

## 前端调用协议部分

**节点管理**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `genseed`                | `/init`                                  | 节点管理    | 初始化节点 (返回助记词)                  |
| `initWallet`             | `/init`                                  | 节点管理    | 初始化新节点 (返回助记词)                           |
| `unlock`                 | `/unlock`                                | 节点管理    | 解锁节点 (参数更复杂,且没返回结果)         |
| `bakeNode`               | `/backup`               | -          | 备份          |
| `connectPeer`            | `/connectpeer`                           | 节点管理    | 连接到对等节点                       |
| `startLink`             | `/startLink`                                  | 节点管理    | 初始化节点 (配置 Litd 终端)                       |
| `startRGB`              | `/startRGB`                                  | 节点管理    | 初始化节点 (启动 RGB 终端)                       |

**Channel 管理**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `listChannels`           | `/listchannels`                          | 通道管理    | 列出通道                     |
| `openChannel`            | `/openchannel`                           | 通道管理    | 打开闪电网络通道                       |
| `closeChannel`           | `/closechannel`                          | 通道管理    | 关闭闪电网络通道                   |
| `createTapdChannel`      | `/openchannel`                           | 通道管理    | 打开闪电网络通道        |


**资产管理**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `enableTapd`             | --(不需要)                               | -          | 启用 Tapd (具体操作待确认)             |
| `syncUniverse`           | `/sync`                               | -          | 同步 Universe (Tapd 相关)              |
| `newTapdAddr`            | `/rgbinvoice`                            | RGB资产    | 创建RGB发票 (用于获取主网 Tapd 资产地址)     |
| `sendTapdAssets`         | `/sendasset`                             | RGB资产    | 发送RGB资产 (链上发送 RGB 资产)       |
| `addTapdInvoice`         | `/lninvoice`                             | 支付       | 创建闪电网络发票 (用于闪电资产发票) |
| `decodeAssetPayReq` | `/decodergbinvoice` | 支付 |  解析闪电资产invoice |
| `queryRateTick(decodeAssetPayReq会替换)`          | -- | -          | 查询费率           |


**链上支付**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `sendCoins`              | `/sendbtc`                               | 比特币操作    | 链上发送比特币                         |
| `walletBalance`          | `/btcbalance`                            | 比特币操作    | 获取比特币余额                     |
| `newAddress`             | `/address`                               | 比特币操作    | 获取比特币地址          |
| `getTransactions`        | `/listtransactions`                      | 比特币操作    | 列出交易                 |


**闪电支付**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `addInvoice`             | `/lninvoice`                             | 支付       | 创建闪电网络发票                       |
| `decodePayReq`           | `/decodelninvoice`                       | 支付       | 解码闪电网络发票                     |
| `sendPayment`            | `/sendpayment`                           | 支付       | 发送支付                       |
| `send`                   | `/sendpayment`                           | 支付       | 发送支付 |
| `receive`                | `/lninvoice`                             | 支付       | 创建闪电网络发票 |
| `sendTapdPayment`        | `/sendpayment`                           | 支付       | 发送支付 (支付闪电指定 LN 发票)      |
| `decodeAssetPayReq` | `/decodergbinvoice` | 支付 | 解码rgbinvoice


**信息管理**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `getInfo`                | `/nodeinfo`                              | 信息       | 获取节点信息                         |
| `linkStatus`             | `/nodeinfo`                              | 信息       | 获取节点信息 (Litd 终端状态)                   |


**其它**

| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `getState`               | `没有,需要根据api返回异常推断`           | -          | 查询节点状态                           |
| `signMessage`            | `/signmessage`                           | 其他       | 签名消息                               |
| `verifyMessage`          | --                                       | -          | 验证消息                               |
| `generateLnlink`         | -- | -          | 生成 Lnlink (Nostr 闪电钱包连接)       |
| `getLnlinkInfo`          | -- | -          | 获取 Lnlink 信息                     |
| `getLnlinkUserList`      | -- | -          | 获取 Lnlink 用户列表                   |
| `changeLnLinkUserStatus` | -- | -          | 改变 LnLink 用户状态                 |
| `getLightSparkBalance`   | -- | -          | 获取 LightSpark 余额                 |
| `lightSparkAddFunds`     | -- | -          | LightSpark 添加资金                  |
| `lightSparkWithdraw`     | -- | -          | LightSpark 提现                      |
| `lightningSparkReceive`  | -- | -          | LightSpark 接收                      |
| `lightningSparkSend`     | -- | -          | LightSpark 发送                      |
| `getLightningSparkTestInvoice` | -- | -          | 获取 LightSpark 测试发票               |
| `aiAssistant`            | -- | -          | AI 助手功能                          |

## 后端检测部分
| `LND` 方法        | RGB                    | API 分组     | 描述                                   |
| ------------------------ | ---------------------------------------- | ---------- | -------------------------------------- |
| `connectPeer` | `/connectpeer` | 节点管理 | 连接到对等点
| `listAssets` | `/listassets` | 资产 | 列出资产列表
| `listPeer` | `listpeer` | 节点管理 | 对等点列表
| `listPayment,trackPaymentV2` | `listpayments` | 支付 | 追踪支付状态
| `listInvoices` | `/listtransfers, /invoicestatus`| 支付 | 追踪资产
| `fetchAssetMeta` | `assetmetadata` | 资产 | 资产