const { getLightningService, combineResult } = require("../common/index");
const {
  NWC_PERMISSIONS,
  INVOICE_STATUS,
  PAYMENT_STATUS,
  SATS_ID,
  WHITE_PUBKEY_LIST,
} = require("../../constants/index.js");
const {
  insertTransaction,
  getTransactions,
  getTransactionsByFilter,
  getLnlinkUser,
  updateTransactionByFilter,
  getAvailableUserSumAuthLimit,
} = require("../db/lndSqliteService.js");

const { getCacheNodeInfo, getOpenedChannelList } = require("./lndService.js");
const {
  addInvoice,
  sendPayment,
  listTprBalances,
  queryRateTick,
  getAssetDecimal,
  listAssets,
} = require("./tprService.js");

const {
  generateLnlink,
  getLnlinkUserList,
  updateLnlinkUserStatus,
} = require("./nwcService.js");
const Decimal = require("decimal.js");
const dayjs = require("dayjs");
const wrapperCache = require("../../utils/nodeCache.js");

const {
  get_buy_flash_account_info,
  buy_flash_account,
  get_mine_flash_account,
  get_mine_transaction,
} = require("./buyFlashAccountService.js");
const { satsToTaprootAssetByRate } = require("../../utils/index.js");
const getBalance = async (lnlinkUser) => {
  try {
    const { list: incomingTxns } = await getTransactionsByFilter({
      link_user_id: lnlinkUser.id,
      status: INVOICE_STATUS.SETTLED,
      type: "incoming",
    });

    const { list: outgoingTxns } = await getTransactionsByFilter({
      link_user_id: lnlinkUser.id,
      status: PAYMENT_STATUS.SUCCEEDED,
      type: "outgoing",
    });

    const incomingBalance = incomingTxns.reduce(
      (acc, item) => new Decimal(acc).plus(item.amount).toString(),
      0
    );
    const outgoingBalance = outgoingTxns.reduce((acc, item) => {
      const feesPaid = 0; // TODO
      return new Decimal(acc).plus(item.amount).plus(feesPaid).toString();
    }, 0);
    let assetName = "";
    const sumChildAuthLimit = await getAvailableUserSumAuthLimit(
      lnlinkUser.asset_id,
      lnlinkUser.pubkey
    );
    const tokenDecimal = await getAssetDecimal(lnlinkUser.asset_id);

    const balance = new Decimal(lnlinkUser.auth_limit)
      .minus(sumChildAuthLimit)
      .plus(incomingBalance)
      .minus(outgoingBalance)
      .toDecimalPlaces(0, Decimal.ROUND_DOWN)
      .toNumber();

    //console.log('--->balance-------', balance, lnlinkUser.auth_limit, sumChildAuthLimit, incomingBalance, outgoingBalance)
    if (lnlinkUser?.asset_id !== SATS_ID) {
      const rpcListBalances = await listTprBalances({
        asset_id: lnlinkUser.asset_id,
      });
      const rpcAssetBalance = rpcListBalances[lnlinkUser.asset_id];
      assetName = rpcAssetBalance?.asset_genesis?.name;
    } else {
      assetName = "sats";
    }
    return {
      balance: new Decimal(balance).lt(0) ? 0 : balance.toString(),
      incomingBalance: incomingBalance,
      outgoingBalance: outgoingBalance,
      assetName,
    };
  } catch (e) {
    console.log("❌~ get_balance: ~ e", e.message);
    throw new Error(e.message);
  }
};

const getBestOutgoingChainId = async (assetId) => {
  console.log("assetId----->", assetId);
  const channelList = await getOpenedChannelList();
  if (assetId === SATS_ID) {
    const filterChannelList = channelList.filter((item) => {
      return (
        item.commitment_type.indexOf("TAPROOT") === -1 && item.active === true
      );
    });
    if (filterChannelList.length > 0) {
      return filterChannelList.sort((a, b) => {
        return Number(b.local_balance) - Number(a.local_balance);
      })[0].channel_id;
    }
  } else {
    const filterChannelList = channelList.filter((item) => {
      const itemAsset = item?.custom_channel_data?.assets?.[0];
      //console.log('itemAsset--->', itemAsset)
      return (
        item.commitment_type.indexOf("TAPROOT") > -1 &&
        item.active === true &&
        itemAsset?.asset_utxo?.asset_genesis?.asset_id === assetId
      );
    });
    //console.log('filterChannelList--->', filterChannelList)
    if (filterChannelList.length > 0) {
      return filterChannelList.sort((a, b) => {
        return Number(b.local_balance) - Number(a.local_balance);
      })[0].channel_id;
    }
  }
};

/* 
  get_info:: done
  make_invoice::done
  pay_invoice::done
  get_balance:done
  list_transactions:done
  lookup_invoice:done

*/

const nwcMethodMap = () => {
  return {
    get_info: async (params = {}) => {
      try {
        const { lnlinkUser } = params;
        const nodeInfo = await getCacheNodeInfo(false);

        const { outgoingBalance, balance, incomingBalance, assetName } =
          await getBalance(lnlinkUser);

        if (nodeInfo) {
          const rateRet =
            lnlinkUser.asset_id === SATS_ID
              ? 1
              : await queryRateTick({
                  transaction_type: 1,
                  subject_asset_id: lnlinkUser.asset_id,
                  subject_asset_mount: 1,
                }).catch((e) => {
                  console.log("❌~ queryRateTick: ~ e", e.message);
                });

          const decimal =
            lnlinkUser.asset_id === SATS_ID
              ? 0
              : await getAssetDecimal(lnlinkUser.asset_id);

          const result = {
            alias: nodeInfo.alias,
            color: nodeInfo.color,
            pubkey: nodeInfo.identity_pubkey,
            network: nodeInfo.chains?.[0]?.network,
            block_height: nodeInfo.block_height,
            block_hash: nodeInfo.block_hash,
            methods: NWC_PERMISSIONS,
            nwc_user: {
              name: lnlinkUser.name,
              pubkey: lnlinkUser.pubkey,
              official_pubkey: process.env.NOSTR_NODE_NPUBKEY,
              account_type: lnlinkUser.account_type,
              social_id: lnlinkUser.social_id,
              auth_limit: lnlinkUser.auth_limit,
              auth_balance: balance,
              outgoing_balance: outgoingBalance,
              incoming_balance: incomingBalance,
              permissions: JSON.parse(lnlinkUser.permissions),
              expire_time: lnlinkUser.expire_time,
              create_time: lnlinkUser.create_time,
              status: lnlinkUser.status,
              asset_name: assetName,
              asset_id: lnlinkUser.asset_id,
              rate: rateRet?.ok?.asset_rates?.subjectAssetRate,
              decimal: decimal,
              node_state: wrapperCache.get("walletState"),
            },
          };

          return combineResult({ result_type: "get_info", result });
        }
      } catch (e) {
        return combineResult({
          result_type: "get_info",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    get_balance: async (params = {}) => {
      //msats
      try {
        const { lnlinkUser } = params;
        const authLimit = lnlinkUser.auth_limit;

        const { balance } = await getBalance(lnlinkUser);

        const msatsBalance = balance * 1000 < 0 ? 0 : balance * 1000;

        return combineResult({
          result_type: "get_balance",
          result: {
            //msats
            balance: msatsBalance,
          },
        });
      } catch (e) {
        console.log("🚀 ~ get_balance: ~ e", e.message);
        return combineResult({
          result_type: "get_balance",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    get_taproot_balance: async (params = {}) => {
      try {
        const { lnlinkUser, asset_id } = params;
        const authLimit = lnlinkUser.auth_limit;
        const { balance } = await getBalance(lnlinkUser);

        return combineResult({
          result_type: "get_taproot_balance",
          result: {
            balance: balance,
            asset_id: asset_id,
          },
        });
      } catch (e) {
        console.log("🚀 ~ get_balance: ~ e", e.message);
        return combineResult({
          result_type: "get_taproot_balance",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    make_taproot_invoice: async (params = {}) => {
      try {
        const {
          event_id,
          amount,
          description,
          description_hash,
          expiry,
          lnlinkUser,
        } = params;
        const asset_id = lnlinkUser.asset_id;

        if (!amount) {
          return combineResult({
            result_type: "make_taproot_invoice",
            error: { code: "OTHER", message: "amount is required" },
          });
        }
        if (!asset_id) {
          return combineResult({
            result_type: "make_taproot_invoice",
            error: { code: "OTHER", message: "asset_id is required" },
          });
        }
        const decimal = await getAssetDecimal(asset_id);
        const create_at = Math.floor(Date.now() / 1000);
        const expire_at = create_at + expiry ?? 5 * 60;
        //const decimalAmount = new Decimal(amount).mul(10 ** decimal).toNumber();
        const invoice = await addInvoice({
          asset_amount: amount,
          asset_id: asset_id,
          description: description,
          description_hash: description_hash,
          expiry: expiry,
          event_id: event_id,
          lnlinkUser: lnlinkUser,
        });

        if (invoice) {
          return combineResult({
            result_type: "make_taproot_invoice",
            result: {
              invoice: invoice?.invoice_result?.payment_request,
              asset_id,
              create_at,
              expire_at,
              amount: amount,
            },
          });
        }
      } catch (e) {
        return combineResult({
          result_type: "make_taproot_invoice",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    make_invoice: async (params = {}) => {
      try {
        const { amount, event_id, lnlinkUser, expiry } = params;
        if (!amount) {
          return combineResult({
            result_type: "make_invoice",
            error: { code: "OTHER", message: "amount is required" },
          });
        }
        const lightningService = getLightningService();
        // const expiry = expiry || 5 * 60;
        const create_at = Math.floor(Date.now() / 1000);
        const expire_at = create_at + expiry ?? 5 * 60;
        const invoice = await lightningService.addInvoice({
          value: new Decimal(amount).div(1000).toNumber(),
          expiry: expiry,
          memo: lnlinkUser?.pubkey,
        });
        if (invoice) {
          const now = dayjs().unix();
          const transaction = {
            event_id: event_id,
            amount: new Decimal(amount).div(1000).toNumber(),
            type: "incoming",
            invoice: invoice.payment_request,
            payment_hash: null,
            create_at: null,
            expire_at: null,
            status: INVOICE_STATUS.OPEN,
            link_user_id: lnlinkUser.id,
            description: null,
            description_hash: null,
            preimage: null,
            fees_paid: null,
            settled_at: null,
            add_index: invoice.add_index,
          };
          await insertTransaction(transaction);
          return combineResult({
            result_type: "make_invoice",
            result: {
              invoice: invoice.payment_request,
              create_at,
              expire_at,
              amount,
              fees_paid: invoice.fees_paid,
            },
          });
        }
      } catch (e) {
        return combineResult({
          result_type: "make_invoice",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    pay_taproot_invoice: async (params = {}) => {
      const { invoice, event_id, lnlinkUser } = params;
      let tempPaymentHash = "";
      try {
        if (!invoice) {
          return combineResult({
            result_type: "pay_taproot_invoice",
            error: { code: "OTHER", message: "Invoice is required" },
          });
        }

        // get transaction by payment_hash
        const transaction = await getTransactionsByFilter({
          invoice: invoice,
        });
        if (transaction.list.length > 0) {
          return combineResult({
            result_type: "pay_taproot_invoice",
            error: {
              code: "PAYMENT_FAILED",
              message: "Payment already exists.",
            },
          });
        }
        const lightningService = getLightningService();

        const outgoing_chan_id = await getBestOutgoingChainId(
          lnlinkUser?.asset_id
        ).catch((e) => {
          console.log("❌~ getBestOutgoingChainId: ~ e", e.message);
          return false;
        });
        if (!outgoing_chan_id) {
          throw new Error("There is no suitable channel available");
        }
        console.log("outgoind_chan_id----->", outgoing_chan_id);
        const decodeInvoice = await lightningService.decodePayReq({
          pay_req: invoice,
        });
        /* const destination = decodeInvoice.destination;
        const NETWORK = process.env.NETWORK;
        const destinationPubkeys = WHITE_PUBKEY_LIST[NETWORK];
        console.log(
          "🚀 ~ pay_taproot_invoice: ~ destinationPubkeys:",
          destinationPubkeys
        );
        if (
          destinationPubkeys.length > 0 &&
          !destinationPubkeys.includes(destination)
        ) {
          throw new Error("Invoice is not supported.");
        } */
        const now = dayjs().unix();
        const invoiceAmount = decodeInvoice.num_satoshis;

        const rateRet = await queryRateTick({
          transaction_type: 1,
          subject_asset_id: lnlinkUser.asset_id,
          subject_asset_mount: 1,
        });
        const feeRate = rateRet?.ok?.asset_rates?.subjectAssetRate;
        const decimal = await getAssetDecimal(lnlinkUser.asset_id);
        const estimateAssetAmount = satsToTaprootAssetByRate(
          decodeInvoice.num_satoshis,
          feeRate
        );

        const { balance } = await getBalance(lnlinkUser);

        if (new Decimal(balance).lt(new Decimal(estimateAssetAmount))) {
          throw new Error("Insufficient balance.");
        }
        const addTransaction = {
          event_id: event_id,
          amount: estimateAssetAmount,
          type: "outgoing",
          invoice: invoice,
          payment_hash: decodeInvoice.payment_hash,
          create_at: now,
          expire_at: null,
          status: PAYMENT_STATUS.IN_FLIGHT,
          link_user_id: lnlinkUser.id,
          preimage: null,
          fees_paid: 0,
          settled_at: null,
          add_index: null,
        };

        await insertTransaction(addTransaction);

        const payment = await sendPayment({
          asset_id: lnlinkUser.asset_id,
          payment_request: invoice,
          outgoing_chan_id: outgoing_chan_id,
        });
        console.log("payment---->", payment);
        if (!payment?.payment_result) {
          await updateTransactionByFilter({
            type: "outgoing",
            payment_hash: decodeInvoice.payment_hash,
            status: PAYMENT_STATUS.FAILED,
            amount: estimateAssetAmount,
          });
          throw new Error(payment?.failure_reason);
        }

        const bidRate = payment?.assepted_sell_order?.bid_asset_rate;

        const assetsAmount = satsToTaprootAssetByRate(
          payment?.payment_result?.value_sat,
          bidRate
        );

        if (payment?.payment_result?.status !== "SUCCEEDED") {
          await updateTransactionByFilter({
            type: "outgoing",
            payment_hash: decodeInvoice.payment_hash,
            status: PAYMENT_STATUS.FAILED,
            amount: assetsAmount || estimateAssetAmount,
          });
          throw new Error(
            payment?.failure_reason || payment?.payment_result?.failure_reason
          );
        }
        if (payment?.payment_result?.payment_hash) {
          const paymentList = await lightningService.listPayments({
            creation_date_start: now,
            include_incomplete: true,
          });
          const retPayment = paymentList.payments.find(
            (item) => item.payment_hash === payment?.payment_result.payment_hash
          );
          const feeSatAmount = retPayment?.fee_sat || 0;
          const feeAssetAmount = satsToTaprootAssetByRate(
            feeSatAmount,
            bidRate
          );

          const transaction = {
            event_id: event_id,
            amount: assetsAmount,
            type: "outgoing",
            invoice: invoice,
            payment_hash: payment?.payment_result?.payment_hash,
            create_at: retPayment?.creation_time_ns
              ? parseInt(retPayment?.creation_time_ns / 1000000000)
              : now,
            expire_at: null,
            status: PAYMENT_STATUS[retPayment?.status],
            link_user_id: lnlinkUser.id,
            preimage:
              payment?.payment_result?.payment_preimage?.toString("hex"),
            fees_paid: feeAssetAmount,
            settled_at: retPayment?.creation_time_ns
              ? parseInt(retPayment?.creation_time_ns / 1000000000)
              : now,
            add_index: retPayment?.payment_index,
          };

          await updateTransactionByFilter({
            type: "outgoing",
            add_index: transaction?.add_index,
            payment_hash: payment?.payment_result?.payment_hash,
            status: transaction.status,
            expire_at: transaction.expire_at,
            description_hash: transaction.description_hash,
            settled_at: transaction.settled_at,
            create_at: transaction.create_at,
            fees_paid: transaction.fees_paid,
          });
          if (payment?.payment_result?.payment_preimage) {
            return combineResult({
              result_type: "pay_invoice",
              result: {
                preimage: payment?.payment_result?.payment_preimage,
                payment_hash: payment?.payment_result?.payment_hash,
                asset_id: lnlinkUser.asset_id,
              },
            });
          }
        }
      } catch (e) {
        return combineResult({
          result_type: "pay_invoice",
          error: { code: "PAYMENT_FAILED", message: e.message },
        });
      }
    },
    pay_invoice: async (params = {}) => {
      const { invoice, event_id, lnlinkUser } = params;
      try {
        if (!invoice) {
          return combineResult({
            result_type: "pay_invoice",
            error: { code: "OTHER", message: "Invoice is required" },
          });
        }
        const lightningService = getLightningService();
        const { balance } = await getBalance(lnlinkUser);
        const decodeInvoice = await lightningService.decodePayReq({
          pay_req: invoice,
        });
        const destination = decodeInvoice.destination;
        const NETWORK = process.env.NETWORK;
        const destinationPubkeys = WHITE_PUBKEY_LIST[NETWORK];
        console.log(
          "🚀 ~ pay_invoice: ~ destinationPubkeys:",
          destinationPubkeys
        );
        if (
          destinationPubkeys.length > 0 &&
          !destinationPubkeys.includes(destination)
        ) {
          throw new Error("Invoice is not supported.");
        }
        const invoicePaymentHash = decodeInvoice.payment_hash;
        // get transaction by payment_hash
        const transaction = await getTransactionsByFilter({
          paymentHash: invoicePaymentHash,
        });
        //console.log('transaction', transaction)
        if (transaction.list.length > 0) {
          return combineResult({
            result_type: "pay_invoice",
            error: {
              code: "PAYMENT_FAILED",
              message: "Payment already exists.",
            },
          });
        }

        const invoiceAmount = decodeInvoice.num_satoshis;
        if (new Decimal(balance).lt(invoiceAmount)) {
          return combineResult({
            result_type: "pay_invoice",
            error: {
              code: "INSUFFICIENT_BALANCE",
              message: "Insufficient balance.",
            },
          });
        }
        const outgoing_chan_id = await getBestOutgoingChainId(
          lnlinkUser?.asset_id
        ).catch((e) => {
          console.log("❌~ getBestOutgoingChainId: ~ e", e.message);
          return false;
        });
        if (!outgoing_chan_id) {
          throw new Error("There is no suitable channel available");
        }
        const now = dayjs().unix();

        const addTransaction = {
          event_id: event_id,
          amount: Number(invoiceAmount),
          type: "outgoing",
          invoice: invoice,
          payment_hash: decodeInvoice.payment_hash,
          create_at: now,
          expire_at: null,
          status: PAYMENT_STATUS.IN_FLIGHT,
          link_user_id: lnlinkUser.id,
          preimage: null,
          fees_paid: 0,
          settled_at: null,
          add_index: null,
        };

        await insertTransaction(addTransaction);

        const payment = await lightningService.sendPaymentSync({
          payment_request: invoice,
          allow_self_payment: true,
          outgoing_chan_id: Number(outgoing_chan_id),
        });

        // console.log("payment---->", payment);
        if (payment?.payment_error) {
          await updateTransactionByFilter({
            type: "outgoing",
            payment_hash: payment?.payment_hash,
            status: PAYMENT_STATUS.FAILED,
          });
          throw new Error(payment?.payment_error);
        }
        if (payment?.payment_hash) {
          const paymentList = await lightningService.listPayments({
            creation_date_start: now,
            include_incomplete: true,
          });
          const retPayment = paymentList.payments.find(
            (item) => item.payment_hash === payment.payment_hash
          );
          //console.log("retPayment", retPayment);
          const transaction = {
            event_id: event_id,
            amount: retPayment?.value_msat ? retPayment?.value_msat / 1000 : 0,
            type: "outgoing",
            invoice: invoice,
            payment_hash: payment?.payment_hash,
            create_at: retPayment?.creation_time_ns
              ? parseInt(retPayment?.creation_time_ns / 1000000000)
              : now,
            expire_at: null,
            status: PAYMENT_STATUS[retPayment?.status],
            link_user_id: lnlinkUser.id,
            preimage: payment?.payment_preimage?.toString("hex"),
            fees_paid: retPayment?.fee_sat,
            settled_at: retPayment?.creation_time_ns
              ? parseInt(retPayment?.creation_time_ns / 1000000000)
              : now,
            add_index: retPayment?.payment_index,
          };
          await updateTransactionByFilter({
            type: "outgoing",
            add_index: transaction?.add_index,
            payment_hash: payment?.payment_hash,
            status: transaction.status,
            expire_at: transaction.expire_at,
            description_hash: transaction.description_hash,
            settled_at: transaction.settled_at,
            create_at: transaction.create_at,
            fees_paid: transaction.fees_paid,
          });
          if (payment?.payment_preimage) {
            return combineResult({
              result_type: "pay_invoice",
              result: {
                preimage: payment?.payment_preimage,
                payment_hash: payment?.payment_hash,
              },
            });
          }
        }
      } catch (e) {
        return combineResult({
          result_type: "pay_invoice",
          error: { code: "PAYMENT_FAILED", message: e.message },
        });
      }
    },
    lookup_invoice: async (params = {}) => {
      try {
        const { payment_hash } = params;

        const lightningService = getLightningService();

        const retInvoice = await lightningService.lookupInvoice({
          r_hash: payment_hash,
        });
        //console.log("🚀 ~ lookup_invoice: ~ retInvoice:", retInvoice)
        if (!retInvoice) {
          throw new Error("invoice not found");
        }
        if (retInvoice) {
          const result = {
            type: retInvoice.payment_request ? "incoming" : "outgoing", // "incoming" for invoices, "outgoing" for payments
            invoice: retInvoice.payment_request, // encoded invoice, optional
            description: retInvoice.memo, // invoice's description, optional
            description_hash: retInvoice.description_hash, // invoice's description hash, optional
            preimage: retInvoice.r_preimage, // payment's preimage, optional if unpaid
            payment_hash: retInvoice.description_hash, // Payment hash for the payment
            amount: retInvoice.value_msat, // value in msats
            fees_paid: "", // value in msats
            created_at: retInvoice.creation_date, // invoice/payment creation time
            expires_at: "", // invoice expiration time, optional if not applicable
            settled_at:
              Number(retInvoice.settle_date) > 0 ? retInvoice.settle_date : "", // invoice/payment settlement time, optional if unpaid
            metadata: {},
          };
          return combineResult({ result_type: "lookup_invoice", result });
        }
      } catch (e) {
        return combineResult({
          result_type: "lookup_invoice",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    list_transactions: async (params = {}) => {
      const {
        from,
        until,
        limit,
        offset = 0,
        unpaid = false,
        type,
        lnlinkUser,
        asset_id,
      } = params;
      try {
        const lightningService = getLightningService();
        let total = 0;

        const getTransactions = async () => {
          const { list: allList, total: allTotal } =
            await getTransactionsByFilter({
              limit,
              from,
              until,
              offset,
              unpaid,
              type: type,
              link_user_id: lnlinkUser.id,
              asset_id,
            });
          total = allTotal;
          return allList.map((item) => ({
            ...item,
            amount_sats: item.amount,
            user_pubkey: lnlinkUser.pubkey,
          }));
        };

        const transactions = await getTransactions();

        return combineResult({
          result_type: "list_transactions",
          result: { transactions: transactions, total },
        });
      } catch (e) {
        return {
          result_type: "list_transactions",
          error: { code: "INTERNAL", message: e.message },
        };
      }
    },
    sign_message: async (params = {}) => {
      try {
        const msg = params.msg;
        if (!msg) {
          throw new Error("msg is required");
        }
        const lightningService = getLightningService();
        const signRet = await lightningService.signMessage({
          msg: Buffer.from(msg),
        });
        return combineResult({
          result_type: "sign_message",
          result: {
            signature: signRet.signature,
          },
        });
      } catch (e) {
        return combineResult({
          result_type: "sign_message",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    verify_message: async (params = {}) => {
      try {
        const { msg, signature } = params;
        if (!msg) {
          throw new Error("msg is required.");
        }
        if (!signature) {
          throw new Error("signature is required.");
        }
        const lightningService = getLightningService();
        const verifyRet = await lightningService.verifyMessage({
          msg: Buffer.from(msg),
          signature: signature,
        });
        return combineResult({
          result_type: "verify_message",
          result: {
            valid: verifyRet.valid,
            pubkey: verifyRet.pubkey,
          },
        });
      } catch (e) {
        return combineResult({
          result_type: "verify_message",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    create_flash_account: async (params = {}) => {
      try {
        const {
          permissions = [],
          account_type,
          social_id,
          auth_limit,
          expire_time,
          name,
          lnlinkUser,
        } = params;

        if (auth_limit > lnlinkUser.authLimit) {
          throw new Error(
            `auth_limit cannot greater than ${lnlinkUser.authLimit}`
          );
        }
        if (expire_time > lnlinkUser.expireTime) {
          throw new Error(
            `expire_time cannot greater than ${lnlinkUser.expireTime}`
          );
        }
        const ret = await generateLnlink({
          permissions,
          account_type,
          social_id,
          auth_limit,
          expire_time,
          name,
          asset_id: lnlinkUser.asset_id,
          parent_pubkey: lnlinkUser.pubkey,
        });
        //const { connectStr } = ret;
        return combineResult({
          result_type: "create_flash_account",
          result: {
            ...ret,
          },
        });
      } catch (e) {
        return combineResult({
          result_type: "create_flash_account",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    list_flash_accounts: async (params = {}) => {
      try {
        const {
          page = 1,
          pageSize = 20,
          type,
          only_runing = false,
          lnlinkUser,
          search = "",
        } = params;
        const retSubAccounts = await getLnlinkUserList({
          page: page,
          pageSize,
          type,
          only_runing: only_runing,
          parent_pubkey: lnlinkUser.pubkey,
          search,
        });
        return combineResult({
          result_type: "list_flash_accounts",
          result: {
            sub_accounts: retSubAccounts,
          },
        });
      } catch (e) {
        return combineResult({
          result_type: "list_flash_accounts",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    toggle_enable_flash_account: async (params = {}) => {
      try {
        const {
          id,
          status,
          page = 1,
          pageSize = 20,
          type,
          only_runing = false,
          lnlinkUser,
          search = "",
        } = params;
        const retSubAccount = await updateLnlinkUserStatus({
          id,
          status,
          page,
          pageSize,
          type,
          only_runing,
          parent_pubkey: lnlinkUser.pubkey,
          search,
        });

        return combineResult({
          result_type: "toggle_enable_sub_account",
          result: {
            ...retSubAccount,
          },
        });
      } catch (e) {
        return combineResult({
          result_type: "toggle_enable_sub_account",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    get_assets: async (params = {}) => {
      try {
        const assets = await listAssets({});
        const mapAssets = assets.map((asset) => ({
          asset_id: asset.asset_id,
          asset_name: asset.asset_name,
          amount: asset.balance,
          decimal: asset.decimal,
        }));
        return combineResult({
          result_type: "get_assets",
          result: mapAssets,
        });
      } catch (e) {
        return combineResult({
          result_type: "get_assets",
          error: { code: "INTERNAL", message: e.message },
        });
      }
    },
    get_buy_flash_account_info,
    buy_flash_account,
    get_mine_flash_account,
    get_mine_transaction,
  };
};
module.exports = nwcMethodMap;
