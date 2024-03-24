export const enum OutputScriptType {
  SCRIPT_TYPE_PUBKEY_HASH = "SCRIPT_TYPE_PUBKEY_HASH",
  SCRIPT_TYPE_SCRIPT_HASH = "SCRIPT_TYPE_SCRIPT_HASH",
  SCRIPT_TYPE_WITNESS_V0_PUBKEY_HASH = "SCRIPT_TYPE_WITNESS_V0_PUBKEY_HASH",
  SCRIPT_TYPE_WITNESS_V0_SCRIPT_HASH = "SCRIPT_TYPE_WITNESS_V0_SCRIPT_HASH",
  SCRIPT_TYPE_PUBKEY = "SCRIPT_TYPE_PUBKEY",
  SCRIPT_TYPE_MULTISIG = "SCRIPT_TYPE_MULTISIG",
  SCRIPT_TYPE_NULLDATA = "SCRIPT_TYPE_NULLDATA",
  SCRIPT_TYPE_NON_STANDARD = "SCRIPT_TYPE_NON_STANDARD",
  SCRIPT_TYPE_WITNESS_UNKNOWN = "SCRIPT_TYPE_WITNESS_UNKNOWN",
  SCRIPT_TYPE_WITNESS_V1_TAPROOT = "SCRIPT_TYPE_WITNESS_V1_TAPROOT",
}

export const encodeOutputScriptType: { [key: string]: number } = {
  SCRIPT_TYPE_PUBKEY_HASH: 0,
  SCRIPT_TYPE_SCRIPT_HASH: 1,
  SCRIPT_TYPE_WITNESS_V0_PUBKEY_HASH: 2,
  SCRIPT_TYPE_WITNESS_V0_SCRIPT_HASH: 3,
  SCRIPT_TYPE_PUBKEY: 4,
  SCRIPT_TYPE_MULTISIG: 5,
  SCRIPT_TYPE_NULLDATA: 6,
  SCRIPT_TYPE_NON_STANDARD: 7,
  SCRIPT_TYPE_WITNESS_UNKNOWN: 8,
  SCRIPT_TYPE_WITNESS_V1_TAPROOT: 9,
};

export const decodeOutputScriptType: { [key: number]: OutputScriptType } = {
  0: OutputScriptType.SCRIPT_TYPE_PUBKEY_HASH,
  1: OutputScriptType.SCRIPT_TYPE_SCRIPT_HASH,
  2: OutputScriptType.SCRIPT_TYPE_WITNESS_V0_PUBKEY_HASH,
  3: OutputScriptType.SCRIPT_TYPE_WITNESS_V0_SCRIPT_HASH,
  4: OutputScriptType.SCRIPT_TYPE_PUBKEY,
  5: OutputScriptType.SCRIPT_TYPE_MULTISIG,
  6: OutputScriptType.SCRIPT_TYPE_NULLDATA,
  7: OutputScriptType.SCRIPT_TYPE_NON_STANDARD,
  8: OutputScriptType.SCRIPT_TYPE_WITNESS_UNKNOWN,
  9: OutputScriptType.SCRIPT_TYPE_WITNESS_V1_TAPROOT,
};

export const enum AddressType {
  WITNESS_PUBKEY_HASH = "WITNESS_PUBKEY_HASH",
  NESTED_PUBKEY_HASH = "NESTED_PUBKEY_HASH",
  UNUSED_WITNESS_PUBKEY_HASH = "UNUSED_WITNESS_PUBKEY_HASH",
  UNUSED_NESTED_PUBKEY_HASH = "UNUSED_NESTED_PUBKEY_HASH",
  TAPROOT_PUBKEY = "TAPROOT_PUBKEY",
  UNUSED_TAPROOT_PUBKEY = "UNUSED_TAPROOT_PUBKEY",
}

export const encodeAddressType: { [key: string]: number } = {
  WITNESS_PUBKEY_HASH: 0,
  NESTED_PUBKEY_HASH: 1,
  UNUSED_WITNESS_PUBKEY_HASH: 2,
  UNUSED_NESTED_PUBKEY_HASH: 3,
  TAPROOT_PUBKEY: 4,
  UNUSED_TAPROOT_PUBKEY: 5,
};

export const decodeAddressType: { [key: number]: AddressType } = {
  0: AddressType.WITNESS_PUBKEY_HASH,
  1: AddressType.NESTED_PUBKEY_HASH,
  2: AddressType.UNUSED_WITNESS_PUBKEY_HASH,
  3: AddressType.UNUSED_NESTED_PUBKEY_HASH,
  4: AddressType.TAPROOT_PUBKEY,
  5: AddressType.UNUSED_TAPROOT_PUBKEY,
};

export const enum CommitmentType {
  UNKNOWN_COMMITMENT_TYPE = "UNKNOWN_COMMITMENT_TYPE",
  LEGACY = "LEGACY",
  STATIC_REMOTE_KEY = "STATIC_REMOTE_KEY",
  ANCHORS = "ANCHORS",
  SCRIPT_ENFORCED_LEASE = "SCRIPT_ENFORCED_LEASE",
  SIMPLE_TAPROOT = "SIMPLE_TAPROOT",
}

export const encodeCommitmentType: { [key: string]: number } = {
  UNKNOWN_COMMITMENT_TYPE: 0,
  LEGACY: 1,
  STATIC_REMOTE_KEY: 2,
  ANCHORS: 3,
  SCRIPT_ENFORCED_LEASE: 4,
  SIMPLE_TAPROOT: 5,
};

export const decodeCommitmentType: { [key: number]: CommitmentType } = {
  0: CommitmentType.UNKNOWN_COMMITMENT_TYPE,
  1: CommitmentType.LEGACY,
  2: CommitmentType.STATIC_REMOTE_KEY,
  3: CommitmentType.ANCHORS,
  4: CommitmentType.SCRIPT_ENFORCED_LEASE,
  5: CommitmentType.SIMPLE_TAPROOT,
};

export const enum Initiator {
  INITIATOR_UNKNOWN = "INITIATOR_UNKNOWN",
  INITIATOR_LOCAL = "INITIATOR_LOCAL",
  INITIATOR_REMOTE = "INITIATOR_REMOTE",
  INITIATOR_BOTH = "INITIATOR_BOTH",
}

export const encodeInitiator: { [key: string]: number } = {
  INITIATOR_UNKNOWN: 0,
  INITIATOR_LOCAL: 1,
  INITIATOR_REMOTE: 2,
  INITIATOR_BOTH: 3,
};

export const decodeInitiator: { [key: number]: Initiator } = {
  0: Initiator.INITIATOR_UNKNOWN,
  1: Initiator.INITIATOR_LOCAL,
  2: Initiator.INITIATOR_REMOTE,
  3: Initiator.INITIATOR_BOTH,
};

export const enum ResolutionType {
  TYPE_UNKNOWN = "TYPE_UNKNOWN",
  ANCHOR = "ANCHOR",
  INCOMING_HTLC = "INCOMING_HTLC",
  OUTGOING_HTLC = "OUTGOING_HTLC",
  COMMIT = "COMMIT",
}

export const encodeResolutionType: { [key: string]: number } = {
  TYPE_UNKNOWN: 0,
  ANCHOR: 1,
  INCOMING_HTLC: 2,
  OUTGOING_HTLC: 3,
  COMMIT: 4,
};

export const decodeResolutionType: { [key: number]: ResolutionType } = {
  0: ResolutionType.TYPE_UNKNOWN,
  1: ResolutionType.ANCHOR,
  2: ResolutionType.INCOMING_HTLC,
  3: ResolutionType.OUTGOING_HTLC,
  4: ResolutionType.COMMIT,
};

export const enum ResolutionOutcome {
  OUTCOME_UNKNOWN = "OUTCOME_UNKNOWN",
  CLAIMED = "CLAIMED",
  UNCLAIMED = "UNCLAIMED",
  ABANDONED = "ABANDONED",
  FIRST_STAGE = "FIRST_STAGE",
  TIMEOUT = "TIMEOUT",
}

export const encodeResolutionOutcome: { [key: string]: number } = {
  OUTCOME_UNKNOWN: 0,
  CLAIMED: 1,
  UNCLAIMED: 2,
  ABANDONED: 3,
  FIRST_STAGE: 4,
  TIMEOUT: 5,
};

export const decodeResolutionOutcome: { [key: number]: ResolutionOutcome } = {
  0: ResolutionOutcome.OUTCOME_UNKNOWN,
  1: ResolutionOutcome.CLAIMED,
  2: ResolutionOutcome.UNCLAIMED,
  3: ResolutionOutcome.ABANDONED,
  4: ResolutionOutcome.FIRST_STAGE,
  5: ResolutionOutcome.TIMEOUT,
};

export const enum NodeMetricType {
  UNKNOWN = "UNKNOWN",
  BETWEENNESS_CENTRALITY = "BETWEENNESS_CENTRALITY",
}

export const encodeNodeMetricType: { [key: string]: number } = {
  UNKNOWN: 0,
  BETWEENNESS_CENTRALITY: 1,
};

export const decodeNodeMetricType: { [key: number]: NodeMetricType } = {
  0: NodeMetricType.UNKNOWN,
  1: NodeMetricType.BETWEENNESS_CENTRALITY,
};

export const enum InvoiceHTLCState {
  ACCEPTED = "ACCEPTED",
  SETTLED = "SETTLED",
  CANCELED = "CANCELED",
}

export const encodeInvoiceHTLCState: { [key: string]: number } = {
  ACCEPTED: 0,
  SETTLED: 1,
  CANCELED: 2,
};

export const decodeInvoiceHTLCState: { [key: number]: InvoiceHTLCState } = {
  0: InvoiceHTLCState.ACCEPTED,
  1: InvoiceHTLCState.SETTLED,
  2: InvoiceHTLCState.CANCELED,
};

export const enum PaymentFailureReason {
  FAILURE_REASON_NONE = "FAILURE_REASON_NONE",
  FAILURE_REASON_TIMEOUT = "FAILURE_REASON_TIMEOUT",
  FAILURE_REASON_NO_ROUTE = "FAILURE_REASON_NO_ROUTE",
  FAILURE_REASON_ERROR = "FAILURE_REASON_ERROR",
  FAILURE_REASON_INCORRECT_PAYMENT_DETAILS = "FAILURE_REASON_INCORRECT_PAYMENT_DETAILS",
  FAILURE_REASON_INSUFFICIENT_BALANCE = "FAILURE_REASON_INSUFFICIENT_BALANCE",
}

export const encodePaymentFailureReason: { [key: string]: number } = {
  FAILURE_REASON_NONE: 0,
  FAILURE_REASON_TIMEOUT: 1,
  FAILURE_REASON_NO_ROUTE: 2,
  FAILURE_REASON_ERROR: 3,
  FAILURE_REASON_INCORRECT_PAYMENT_DETAILS: 4,
  FAILURE_REASON_INSUFFICIENT_BALANCE: 5,
};

export const decodePaymentFailureReason: { [key: number]: PaymentFailureReason } = {
  0: PaymentFailureReason.FAILURE_REASON_NONE,
  1: PaymentFailureReason.FAILURE_REASON_TIMEOUT,
  2: PaymentFailureReason.FAILURE_REASON_NO_ROUTE,
  3: PaymentFailureReason.FAILURE_REASON_ERROR,
  4: PaymentFailureReason.FAILURE_REASON_INCORRECT_PAYMENT_DETAILS,
  5: PaymentFailureReason.FAILURE_REASON_INSUFFICIENT_BALANCE,
};

export const enum FeatureBit {
  DATALOSS_PROTECT_REQ = "DATALOSS_PROTECT_REQ",
  DATALOSS_PROTECT_OPT = "DATALOSS_PROTECT_OPT",
  INITIAL_ROUING_SYNC = "INITIAL_ROUING_SYNC",
  UPFRONT_SHUTDOWN_SCRIPT_REQ = "UPFRONT_SHUTDOWN_SCRIPT_REQ",
  UPFRONT_SHUTDOWN_SCRIPT_OPT = "UPFRONT_SHUTDOWN_SCRIPT_OPT",
  GOSSIP_QUERIES_REQ = "GOSSIP_QUERIES_REQ",
  GOSSIP_QUERIES_OPT = "GOSSIP_QUERIES_OPT",
  TLV_ONION_REQ = "TLV_ONION_REQ",
  TLV_ONION_OPT = "TLV_ONION_OPT",
  EXT_GOSSIP_QUERIES_REQ = "EXT_GOSSIP_QUERIES_REQ",
  EXT_GOSSIP_QUERIES_OPT = "EXT_GOSSIP_QUERIES_OPT",
  STATIC_REMOTE_KEY_REQ = "STATIC_REMOTE_KEY_REQ",
  STATIC_REMOTE_KEY_OPT = "STATIC_REMOTE_KEY_OPT",
  PAYMENT_ADDR_REQ = "PAYMENT_ADDR_REQ",
  PAYMENT_ADDR_OPT = "PAYMENT_ADDR_OPT",
  MPP_REQ = "MPP_REQ",
  MPP_OPT = "MPP_OPT",
  WUMBO_CHANNELS_REQ = "WUMBO_CHANNELS_REQ",
  WUMBO_CHANNELS_OPT = "WUMBO_CHANNELS_OPT",
  ANCHORS_REQ = "ANCHORS_REQ",
  ANCHORS_OPT = "ANCHORS_OPT",
  ANCHORS_ZERO_FEE_HTLC_REQ = "ANCHORS_ZERO_FEE_HTLC_REQ",
  ANCHORS_ZERO_FEE_HTLC_OPT = "ANCHORS_ZERO_FEE_HTLC_OPT",
  AMP_REQ = "AMP_REQ",
  AMP_OPT = "AMP_OPT",
}

export const encodeFeatureBit: { [key: string]: number } = {
  DATALOSS_PROTECT_REQ: 0,
  DATALOSS_PROTECT_OPT: 1,
  INITIAL_ROUING_SYNC: 3,
  UPFRONT_SHUTDOWN_SCRIPT_REQ: 4,
  UPFRONT_SHUTDOWN_SCRIPT_OPT: 5,
  GOSSIP_QUERIES_REQ: 6,
  GOSSIP_QUERIES_OPT: 7,
  TLV_ONION_REQ: 8,
  TLV_ONION_OPT: 9,
  EXT_GOSSIP_QUERIES_REQ: 10,
  EXT_GOSSIP_QUERIES_OPT: 11,
  STATIC_REMOTE_KEY_REQ: 12,
  STATIC_REMOTE_KEY_OPT: 13,
  PAYMENT_ADDR_REQ: 14,
  PAYMENT_ADDR_OPT: 15,
  MPP_REQ: 16,
  MPP_OPT: 17,
  WUMBO_CHANNELS_REQ: 18,
  WUMBO_CHANNELS_OPT: 19,
  ANCHORS_REQ: 20,
  ANCHORS_OPT: 21,
  ANCHORS_ZERO_FEE_HTLC_REQ: 22,
  ANCHORS_ZERO_FEE_HTLC_OPT: 23,
  AMP_REQ: 30,
  AMP_OPT: 31,
};

export const decodeFeatureBit: { [key: number]: FeatureBit } = {
  0: FeatureBit.DATALOSS_PROTECT_REQ,
  1: FeatureBit.DATALOSS_PROTECT_OPT,
  3: FeatureBit.INITIAL_ROUING_SYNC,
  4: FeatureBit.UPFRONT_SHUTDOWN_SCRIPT_REQ,
  5: FeatureBit.UPFRONT_SHUTDOWN_SCRIPT_OPT,
  6: FeatureBit.GOSSIP_QUERIES_REQ,
  7: FeatureBit.GOSSIP_QUERIES_OPT,
  8: FeatureBit.TLV_ONION_REQ,
  9: FeatureBit.TLV_ONION_OPT,
  10: FeatureBit.EXT_GOSSIP_QUERIES_REQ,
  11: FeatureBit.EXT_GOSSIP_QUERIES_OPT,
  12: FeatureBit.STATIC_REMOTE_KEY_REQ,
  13: FeatureBit.STATIC_REMOTE_KEY_OPT,
  14: FeatureBit.PAYMENT_ADDR_REQ,
  15: FeatureBit.PAYMENT_ADDR_OPT,
  16: FeatureBit.MPP_REQ,
  17: FeatureBit.MPP_OPT,
  18: FeatureBit.WUMBO_CHANNELS_REQ,
  19: FeatureBit.WUMBO_CHANNELS_OPT,
  20: FeatureBit.ANCHORS_REQ,
  21: FeatureBit.ANCHORS_OPT,
  22: FeatureBit.ANCHORS_ZERO_FEE_HTLC_REQ,
  23: FeatureBit.ANCHORS_ZERO_FEE_HTLC_OPT,
  30: FeatureBit.AMP_REQ,
  31: FeatureBit.AMP_OPT,
};

export const enum UpdateFailure {
  UPDATE_FAILURE_UNKNOWN = "UPDATE_FAILURE_UNKNOWN",
  UPDATE_FAILURE_PENDING = "UPDATE_FAILURE_PENDING",
  UPDATE_FAILURE_NOT_FOUND = "UPDATE_FAILURE_NOT_FOUND",
  UPDATE_FAILURE_INTERNAL_ERR = "UPDATE_FAILURE_INTERNAL_ERR",
  UPDATE_FAILURE_INVALID_PARAMETER = "UPDATE_FAILURE_INVALID_PARAMETER",
}

export const encodeUpdateFailure: { [key: string]: number } = {
  UPDATE_FAILURE_UNKNOWN: 0,
  UPDATE_FAILURE_PENDING: 1,
  UPDATE_FAILURE_NOT_FOUND: 2,
  UPDATE_FAILURE_INTERNAL_ERR: 3,
  UPDATE_FAILURE_INVALID_PARAMETER: 4,
};

export const decodeUpdateFailure: { [key: number]: UpdateFailure } = {
  0: UpdateFailure.UPDATE_FAILURE_UNKNOWN,
  1: UpdateFailure.UPDATE_FAILURE_PENDING,
  2: UpdateFailure.UPDATE_FAILURE_NOT_FOUND,
  3: UpdateFailure.UPDATE_FAILURE_INTERNAL_ERR,
  4: UpdateFailure.UPDATE_FAILURE_INVALID_PARAMETER,
};

export interface LookupHtlcResolutionRequest {
  chan_id?: Long;
  htlc_index?: Long;
}

export function encodeLookupHtlcResolutionRequest(message: LookupHtlcResolutionRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeLookupHtlcResolutionRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeLookupHtlcResolutionRequest(message: LookupHtlcResolutionRequest, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }

  // optional uint64 htlc_index = 2;
  let $htlc_index = message.htlc_index;
  if ($htlc_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $htlc_index);
  }
}

export function decodeLookupHtlcResolutionRequest(binary: Uint8Array): LookupHtlcResolutionRequest {
  return _decodeLookupHtlcResolutionRequest(wrapByteBuffer(binary));
}

function _decodeLookupHtlcResolutionRequest(bb: ByteBuffer): LookupHtlcResolutionRequest {
  let message: LookupHtlcResolutionRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 htlc_index = 2;
      case 2: {
        message.htlc_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface LookupHtlcResolutionResponse {
  settled?: boolean;
  offchain?: boolean;
}

export function encodeLookupHtlcResolutionResponse(message: LookupHtlcResolutionResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeLookupHtlcResolutionResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeLookupHtlcResolutionResponse(message: LookupHtlcResolutionResponse, bb: ByteBuffer): void {
  // optional bool settled = 1;
  let $settled = message.settled;
  if ($settled !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $settled ? 1 : 0);
  }

  // optional bool offchain = 2;
  let $offchain = message.offchain;
  if ($offchain !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $offchain ? 1 : 0);
  }
}

export function decodeLookupHtlcResolutionResponse(binary: Uint8Array): LookupHtlcResolutionResponse {
  return _decodeLookupHtlcResolutionResponse(wrapByteBuffer(binary));
}

function _decodeLookupHtlcResolutionResponse(bb: ByteBuffer): LookupHtlcResolutionResponse {
  let message: LookupHtlcResolutionResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool settled = 1;
      case 1: {
        message.settled = !!readByte(bb);
        break;
      }

      // optional bool offchain = 2;
      case 2: {
        message.offchain = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SubscribeCustomMessagesRequest {
}

export function encodeSubscribeCustomMessagesRequest(message: SubscribeCustomMessagesRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSubscribeCustomMessagesRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSubscribeCustomMessagesRequest(message: SubscribeCustomMessagesRequest, bb: ByteBuffer): void {
}

export function decodeSubscribeCustomMessagesRequest(binary: Uint8Array): SubscribeCustomMessagesRequest {
  return _decodeSubscribeCustomMessagesRequest(wrapByteBuffer(binary));
}

function _decodeSubscribeCustomMessagesRequest(bb: ByteBuffer): SubscribeCustomMessagesRequest {
  let message: SubscribeCustomMessagesRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface CustomMessage {
  peer?: Uint8Array;
  type?: number;
  data?: Uint8Array;
}

export function encodeCustomMessage(message: CustomMessage): Uint8Array {
  let bb = popByteBuffer();
  _encodeCustomMessage(message, bb);
  return toUint8Array(bb);
}

function _encodeCustomMessage(message: CustomMessage, bb: ByteBuffer): void {
  // optional bytes peer = 1;
  let $peer = message.peer;
  if ($peer !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $peer.length), writeBytes(bb, $peer);
  }

  // optional uint32 type = 2;
  let $type = message.type;
  if ($type !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, $type);
  }

  // optional bytes data = 3;
  let $data = message.data;
  if ($data !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $data.length), writeBytes(bb, $data);
  }
}

export function decodeCustomMessage(binary: Uint8Array): CustomMessage {
  return _decodeCustomMessage(wrapByteBuffer(binary));
}

function _decodeCustomMessage(bb: ByteBuffer): CustomMessage {
  let message: CustomMessage = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes peer = 1;
      case 1: {
        message.peer = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 type = 2;
      case 2: {
        message.type = readVarint32(bb) >>> 0;
        break;
      }

      // optional bytes data = 3;
      case 3: {
        message.data = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendCustomMessageRequest {
  peer?: Uint8Array;
  type?: number;
  data?: Uint8Array;
}

export function encodeSendCustomMessageRequest(message: SendCustomMessageRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendCustomMessageRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSendCustomMessageRequest(message: SendCustomMessageRequest, bb: ByteBuffer): void {
  // optional bytes peer = 1;
  let $peer = message.peer;
  if ($peer !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $peer.length), writeBytes(bb, $peer);
  }

  // optional uint32 type = 2;
  let $type = message.type;
  if ($type !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, $type);
  }

  // optional bytes data = 3;
  let $data = message.data;
  if ($data !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $data.length), writeBytes(bb, $data);
  }
}

export function decodeSendCustomMessageRequest(binary: Uint8Array): SendCustomMessageRequest {
  return _decodeSendCustomMessageRequest(wrapByteBuffer(binary));
}

function _decodeSendCustomMessageRequest(bb: ByteBuffer): SendCustomMessageRequest {
  let message: SendCustomMessageRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes peer = 1;
      case 1: {
        message.peer = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 type = 2;
      case 2: {
        message.type = readVarint32(bb) >>> 0;
        break;
      }

      // optional bytes data = 3;
      case 3: {
        message.data = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendCustomMessageResponse {
}

export function encodeSendCustomMessageResponse(message: SendCustomMessageResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendCustomMessageResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeSendCustomMessageResponse(message: SendCustomMessageResponse, bb: ByteBuffer): void {
}

export function decodeSendCustomMessageResponse(binary: Uint8Array): SendCustomMessageResponse {
  return _decodeSendCustomMessageResponse(wrapByteBuffer(binary));
}

function _decodeSendCustomMessageResponse(bb: ByteBuffer): SendCustomMessageResponse {
  let message: SendCustomMessageResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Utxo {
  address_type?: AddressType;
  address?: string;
  amount_sat?: Long;
  pk_script?: string;
  outpoint?: OutPoint;
  confirmations?: Long;
}

export function encodeUtxo(message: Utxo): Uint8Array {
  let bb = popByteBuffer();
  _encodeUtxo(message, bb);
  return toUint8Array(bb);
}

function _encodeUtxo(message: Utxo, bb: ByteBuffer): void {
  // optional AddressType address_type = 1;
  let $address_type = message.address_type;
  if ($address_type !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, encodeAddressType[$address_type]);
  }

  // optional string address = 2;
  let $address = message.address;
  if ($address !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $address);
  }

  // optional int64 amount_sat = 3;
  let $amount_sat = message.amount_sat;
  if ($amount_sat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $amount_sat);
  }

  // optional string pk_script = 4;
  let $pk_script = message.pk_script;
  if ($pk_script !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $pk_script);
  }

  // optional OutPoint outpoint = 5;
  let $outpoint = message.outpoint;
  if ($outpoint !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeOutPoint($outpoint, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 confirmations = 6;
  let $confirmations = message.confirmations;
  if ($confirmations !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $confirmations);
  }
}

export function decodeUtxo(binary: Uint8Array): Utxo {
  return _decodeUtxo(wrapByteBuffer(binary));
}

function _decodeUtxo(bb: ByteBuffer): Utxo {
  let message: Utxo = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional AddressType address_type = 1;
      case 1: {
        message.address_type = decodeAddressType[readVarint32(bb)];
        break;
      }

      // optional string address = 2;
      case 2: {
        message.address = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 amount_sat = 3;
      case 3: {
        message.amount_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string pk_script = 4;
      case 4: {
        message.pk_script = readString(bb, readVarint32(bb));
        break;
      }

      // optional OutPoint outpoint = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.outpoint = _decodeOutPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 confirmations = 6;
      case 6: {
        message.confirmations = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface OutputDetail {
  output_type?: OutputScriptType;
  address?: string;
  pk_script?: string;
  output_index?: Long;
  amount?: Long;
  is_our_address?: boolean;
}

export function encodeOutputDetail(message: OutputDetail): Uint8Array {
  let bb = popByteBuffer();
  _encodeOutputDetail(message, bb);
  return toUint8Array(bb);
}

function _encodeOutputDetail(message: OutputDetail, bb: ByteBuffer): void {
  // optional OutputScriptType output_type = 1;
  let $output_type = message.output_type;
  if ($output_type !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, encodeOutputScriptType[$output_type]);
  }

  // optional string address = 2;
  let $address = message.address;
  if ($address !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $address);
  }

  // optional string pk_script = 3;
  let $pk_script = message.pk_script;
  if ($pk_script !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $pk_script);
  }

  // optional int64 output_index = 4;
  let $output_index = message.output_index;
  if ($output_index !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $output_index);
  }

  // optional int64 amount = 5;
  let $amount = message.amount;
  if ($amount !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $amount);
  }

  // optional bool is_our_address = 6;
  let $is_our_address = message.is_our_address;
  if ($is_our_address !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $is_our_address ? 1 : 0);
  }
}

export function decodeOutputDetail(binary: Uint8Array): OutputDetail {
  return _decodeOutputDetail(wrapByteBuffer(binary));
}

function _decodeOutputDetail(bb: ByteBuffer): OutputDetail {
  let message: OutputDetail = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional OutputScriptType output_type = 1;
      case 1: {
        message.output_type = decodeOutputScriptType[readVarint32(bb)];
        break;
      }

      // optional string address = 2;
      case 2: {
        message.address = readString(bb, readVarint32(bb));
        break;
      }

      // optional string pk_script = 3;
      case 3: {
        message.pk_script = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 output_index = 4;
      case 4: {
        message.output_index = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amount = 5;
      case 5: {
        message.amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool is_our_address = 6;
      case 6: {
        message.is_our_address = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Transaction {
  tx_hash?: string;
  amount?: Long;
  num_confirmations?: number;
  block_hash?: string;
  block_height?: number;
  time_stamp?: Long;
  total_fees?: Long;
  dest_addresses?: string[];
  output_details?: OutputDetail[];
  raw_tx_hex?: string;
  label?: string;
  previous_outpoints?: PreviousOutPoint[];
}

export function encodeTransaction(message: Transaction): Uint8Array {
  let bb = popByteBuffer();
  _encodeTransaction(message, bb);
  return toUint8Array(bb);
}

function _encodeTransaction(message: Transaction, bb: ByteBuffer): void {
  // optional string tx_hash = 1;
  let $tx_hash = message.tx_hash;
  if ($tx_hash !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $tx_hash);
  }

  // optional int64 amount = 2;
  let $amount = message.amount;
  if ($amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $amount);
  }

  // optional int32 num_confirmations = 3;
  let $num_confirmations = message.num_confirmations;
  if ($num_confirmations !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, intToLong($num_confirmations));
  }

  // optional string block_hash = 4;
  let $block_hash = message.block_hash;
  if ($block_hash !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $block_hash);
  }

  // optional int32 block_height = 5;
  let $block_height = message.block_height;
  if ($block_height !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, intToLong($block_height));
  }

  // optional int64 time_stamp = 6;
  let $time_stamp = message.time_stamp;
  if ($time_stamp !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $time_stamp);
  }

  // optional int64 total_fees = 7;
  let $total_fees = message.total_fees;
  if ($total_fees !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $total_fees);
  }

  // repeated string dest_addresses = 8;
  let array$dest_addresses = message.dest_addresses;
  if (array$dest_addresses !== undefined) {
    for (let value of array$dest_addresses) {
      writeVarint32(bb, 66);
      writeString(bb, value);
    }
  }

  // repeated OutputDetail output_details = 11;
  let array$output_details = message.output_details;
  if (array$output_details !== undefined) {
    for (let value of array$output_details) {
      writeVarint32(bb, 90);
      let nested = popByteBuffer();
      _encodeOutputDetail(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional string raw_tx_hex = 9;
  let $raw_tx_hex = message.raw_tx_hex;
  if ($raw_tx_hex !== undefined) {
    writeVarint32(bb, 74);
    writeString(bb, $raw_tx_hex);
  }

  // optional string label = 10;
  let $label = message.label;
  if ($label !== undefined) {
    writeVarint32(bb, 82);
    writeString(bb, $label);
  }

  // repeated PreviousOutPoint previous_outpoints = 12;
  let array$previous_outpoints = message.previous_outpoints;
  if (array$previous_outpoints !== undefined) {
    for (let value of array$previous_outpoints) {
      writeVarint32(bb, 98);
      let nested = popByteBuffer();
      _encodePreviousOutPoint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeTransaction(binary: Uint8Array): Transaction {
  return _decodeTransaction(wrapByteBuffer(binary));
}

function _decodeTransaction(bb: ByteBuffer): Transaction {
  let message: Transaction = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string tx_hash = 1;
      case 1: {
        message.tx_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 amount = 2;
      case 2: {
        message.amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int32 num_confirmations = 3;
      case 3: {
        message.num_confirmations = readVarint32(bb);
        break;
      }

      // optional string block_hash = 4;
      case 4: {
        message.block_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional int32 block_height = 5;
      case 5: {
        message.block_height = readVarint32(bb);
        break;
      }

      // optional int64 time_stamp = 6;
      case 6: {
        message.time_stamp = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 total_fees = 7;
      case 7: {
        message.total_fees = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated string dest_addresses = 8;
      case 8: {
        let values = message.dest_addresses || (message.dest_addresses = []);
        values.push(readString(bb, readVarint32(bb)));
        break;
      }

      // repeated OutputDetail output_details = 11;
      case 11: {
        let limit = pushTemporaryLength(bb);
        let values = message.output_details || (message.output_details = []);
        values.push(_decodeOutputDetail(bb));
        bb.limit = limit;
        break;
      }

      // optional string raw_tx_hex = 9;
      case 9: {
        message.raw_tx_hex = readString(bb, readVarint32(bb));
        break;
      }

      // optional string label = 10;
      case 10: {
        message.label = readString(bb, readVarint32(bb));
        break;
      }

      // repeated PreviousOutPoint previous_outpoints = 12;
      case 12: {
        let limit = pushTemporaryLength(bb);
        let values = message.previous_outpoints || (message.previous_outpoints = []);
        values.push(_decodePreviousOutPoint(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetTransactionsRequest {
  start_height?: number;
  end_height?: number;
  account?: string;
}

export function encodeGetTransactionsRequest(message: GetTransactionsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetTransactionsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeGetTransactionsRequest(message: GetTransactionsRequest, bb: ByteBuffer): void {
  // optional int32 start_height = 1;
  let $start_height = message.start_height;
  if ($start_height !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, intToLong($start_height));
  }

  // optional int32 end_height = 2;
  let $end_height = message.end_height;
  if ($end_height !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($end_height));
  }

  // optional string account = 3;
  let $account = message.account;
  if ($account !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $account);
  }
}

export function decodeGetTransactionsRequest(binary: Uint8Array): GetTransactionsRequest {
  return _decodeGetTransactionsRequest(wrapByteBuffer(binary));
}

function _decodeGetTransactionsRequest(bb: ByteBuffer): GetTransactionsRequest {
  let message: GetTransactionsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int32 start_height = 1;
      case 1: {
        message.start_height = readVarint32(bb);
        break;
      }

      // optional int32 end_height = 2;
      case 2: {
        message.end_height = readVarint32(bb);
        break;
      }

      // optional string account = 3;
      case 3: {
        message.account = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface TransactionDetails {
  transactions?: Transaction[];
}

export function encodeTransactionDetails(message: TransactionDetails): Uint8Array {
  let bb = popByteBuffer();
  _encodeTransactionDetails(message, bb);
  return toUint8Array(bb);
}

function _encodeTransactionDetails(message: TransactionDetails, bb: ByteBuffer): void {
  // repeated Transaction transactions = 1;
  let array$transactions = message.transactions;
  if (array$transactions !== undefined) {
    for (let value of array$transactions) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeTransaction(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeTransactionDetails(binary: Uint8Array): TransactionDetails {
  return _decodeTransactionDetails(wrapByteBuffer(binary));
}

function _decodeTransactionDetails(bb: ByteBuffer): TransactionDetails {
  let message: TransactionDetails = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Transaction transactions = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.transactions || (message.transactions = []);
        values.push(_decodeTransaction(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FeeLimit {
  fixed?: Long;
  fixed_msat?: Long;
  percent?: Long;
}

export function encodeFeeLimit(message: FeeLimit): Uint8Array {
  let bb = popByteBuffer();
  _encodeFeeLimit(message, bb);
  return toUint8Array(bb);
}

function _encodeFeeLimit(message: FeeLimit, bb: ByteBuffer): void {
  // optional int64 fixed = 1;
  let $fixed = message.fixed;
  if ($fixed !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $fixed);
  }

  // optional int64 fixed_msat = 3;
  let $fixed_msat = message.fixed_msat;
  if ($fixed_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $fixed_msat);
  }

  // optional int64 percent = 2;
  let $percent = message.percent;
  if ($percent !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $percent);
  }
}

export function decodeFeeLimit(binary: Uint8Array): FeeLimit {
  return _decodeFeeLimit(wrapByteBuffer(binary));
}

function _decodeFeeLimit(bb: ByteBuffer): FeeLimit {
  let message: FeeLimit = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 fixed = 1;
      case 1: {
        message.fixed = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fixed_msat = 3;
      case 3: {
        message.fixed_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 percent = 2;
      case 2: {
        message.percent = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendRequest {
  dest?: Uint8Array;
  dest_string?: string;
  amt?: Long;
  amt_msat?: Long;
  payment_hash?: Uint8Array;
  payment_hash_string?: string;
  payment_request?: string;
  final_cltv_delta?: number;
  fee_limit?: FeeLimit;
  outgoing_chan_id?: Long;
  last_hop_pubkey?: Uint8Array;
  cltv_limit?: number;
  dest_custom_records?: { [key: string]: Uint8Array };
  allow_self_payment?: boolean;
  dest_features?: FeatureBit[];
  payment_addr?: Uint8Array;
}

export function encodeSendRequest(message: SendRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSendRequest(message: SendRequest, bb: ByteBuffer): void {
  // optional bytes dest = 1;
  let $dest = message.dest;
  if ($dest !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $dest.length), writeBytes(bb, $dest);
  }

  // optional string dest_string = 2;
  let $dest_string = message.dest_string;
  if ($dest_string !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $dest_string);
  }

  // optional int64 amt = 3;
  let $amt = message.amt;
  if ($amt !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $amt);
  }

  // optional int64 amt_msat = 12;
  let $amt_msat = message.amt_msat;
  if ($amt_msat !== undefined) {
    writeVarint32(bb, 96);
    writeVarint64(bb, $amt_msat);
  }

  // optional bytes payment_hash = 4;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $payment_hash.length), writeBytes(bb, $payment_hash);
  }

  // optional string payment_hash_string = 5;
  let $payment_hash_string = message.payment_hash_string;
  if ($payment_hash_string !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $payment_hash_string);
  }

  // optional string payment_request = 6;
  let $payment_request = message.payment_request;
  if ($payment_request !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $payment_request);
  }

  // optional int32 final_cltv_delta = 7;
  let $final_cltv_delta = message.final_cltv_delta;
  if ($final_cltv_delta !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, intToLong($final_cltv_delta));
  }

  // optional FeeLimit fee_limit = 8;
  let $fee_limit = message.fee_limit;
  if ($fee_limit !== undefined) {
    writeVarint32(bb, 66);
    let nested = popByteBuffer();
    _encodeFeeLimit($fee_limit, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint64 outgoing_chan_id = 9;
  let $outgoing_chan_id = message.outgoing_chan_id;
  if ($outgoing_chan_id !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $outgoing_chan_id);
  }

  // optional bytes last_hop_pubkey = 13;
  let $last_hop_pubkey = message.last_hop_pubkey;
  if ($last_hop_pubkey !== undefined) {
    writeVarint32(bb, 106);
    writeVarint32(bb, $last_hop_pubkey.length), writeBytes(bb, $last_hop_pubkey);
  }

  // optional uint32 cltv_limit = 10;
  let $cltv_limit = message.cltv_limit;
  if ($cltv_limit !== undefined) {
    writeVarint32(bb, 80);
    writeVarint32(bb, $cltv_limit);
  }

  // optional map<uint64, bytes> dest_custom_records = 11;
  let map$dest_custom_records = message.dest_custom_records;
  if (map$dest_custom_records !== undefined) {
    for (let key in map$dest_custom_records) {
      let nested = popByteBuffer();
      let value = map$dest_custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 90);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bool allow_self_payment = 14;
  let $allow_self_payment = message.allow_self_payment;
  if ($allow_self_payment !== undefined) {
    writeVarint32(bb, 112);
    writeByte(bb, $allow_self_payment ? 1 : 0);
  }

  // repeated FeatureBit dest_features = 15;
  let array$dest_features = message.dest_features;
  if (array$dest_features !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$dest_features) {
      writeVarint32(packed, encodeFeatureBit[value]);
    }
    writeVarint32(bb, 122);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }

  // optional bytes payment_addr = 16;
  let $payment_addr = message.payment_addr;
  if ($payment_addr !== undefined) {
    writeVarint32(bb, 130);
    writeVarint32(bb, $payment_addr.length), writeBytes(bb, $payment_addr);
  }
}

export function decodeSendRequest(binary: Uint8Array): SendRequest {
  return _decodeSendRequest(wrapByteBuffer(binary));
}

function _decodeSendRequest(bb: ByteBuffer): SendRequest {
  let message: SendRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes dest = 1;
      case 1: {
        message.dest = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string dest_string = 2;
      case 2: {
        message.dest_string = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 amt = 3;
      case 3: {
        message.amt = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_msat = 12;
      case 12: {
        message.amt_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bytes payment_hash = 4;
      case 4: {
        message.payment_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string payment_hash_string = 5;
      case 5: {
        message.payment_hash_string = readString(bb, readVarint32(bb));
        break;
      }

      // optional string payment_request = 6;
      case 6: {
        message.payment_request = readString(bb, readVarint32(bb));
        break;
      }

      // optional int32 final_cltv_delta = 7;
      case 7: {
        message.final_cltv_delta = readVarint32(bb);
        break;
      }

      // optional FeeLimit fee_limit = 8;
      case 8: {
        let limit = pushTemporaryLength(bb);
        message.fee_limit = _decodeFeeLimit(bb);
        bb.limit = limit;
        break;
      }

      // optional uint64 outgoing_chan_id = 9;
      case 9: {
        message.outgoing_chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes last_hop_pubkey = 13;
      case 13: {
        message.last_hop_pubkey = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 cltv_limit = 10;
      case 10: {
        message.cltv_limit = readVarint32(bb) >>> 0;
        break;
      }

      // optional map<uint64, bytes> dest_custom_records = 11;
      case 11: {
        let values = message.dest_custom_records || (message.dest_custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: dest_custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional bool allow_self_payment = 14;
      case 14: {
        message.allow_self_payment = !!readByte(bb);
        break;
      }

      // repeated FeatureBit dest_features = 15;
      case 15: {
        let values = message.dest_features || (message.dest_features = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(decodeFeatureBit[readVarint32(bb)]);
          }
          bb.limit = outerLimit;
        } else {
          values.push(decodeFeatureBit[readVarint32(bb)]);
        }
        break;
      }

      // optional bytes payment_addr = 16;
      case 16: {
        message.payment_addr = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendResponse {
  payment_error?: string;
  payment_preimage?: Uint8Array;
  payment_route?: Route;
  payment_hash?: Uint8Array;
}

export function encodeSendResponse(message: SendResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeSendResponse(message: SendResponse, bb: ByteBuffer): void {
  // optional string payment_error = 1;
  let $payment_error = message.payment_error;
  if ($payment_error !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $payment_error);
  }

  // optional bytes payment_preimage = 2;
  let $payment_preimage = message.payment_preimage;
  if ($payment_preimage !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $payment_preimage.length), writeBytes(bb, $payment_preimage);
  }

  // optional Route payment_route = 3;
  let $payment_route = message.payment_route;
  if ($payment_route !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeRoute($payment_route, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes payment_hash = 4;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $payment_hash.length), writeBytes(bb, $payment_hash);
  }
}

export function decodeSendResponse(binary: Uint8Array): SendResponse {
  return _decodeSendResponse(wrapByteBuffer(binary));
}

function _decodeSendResponse(bb: ByteBuffer): SendResponse {
  let message: SendResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string payment_error = 1;
      case 1: {
        message.payment_error = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes payment_preimage = 2;
      case 2: {
        message.payment_preimage = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional Route payment_route = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.payment_route = _decodeRoute(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes payment_hash = 4;
      case 4: {
        message.payment_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendToRouteRequest {
  payment_hash?: Uint8Array;
  payment_hash_string?: string;
  3?: reserved;
  route?: Route;
}

export function encodeSendToRouteRequest(message: SendToRouteRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendToRouteRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSendToRouteRequest(message: SendToRouteRequest, bb: ByteBuffer): void {
  // optional bytes payment_hash = 1;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $payment_hash.length), writeBytes(bb, $payment_hash);
  }

  // optional string payment_hash_string = 2;
  let $payment_hash_string = message.payment_hash_string;
  if ($payment_hash_string !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $payment_hash_string);
  }

  // optional reserved 3 = 0;
  let $3 = message.3;
  if ($3 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($3, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Route route = 4;
  let $route = message.route;
  if ($route !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeRoute($route, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeSendToRouteRequest(binary: Uint8Array): SendToRouteRequest {
  return _decodeSendToRouteRequest(wrapByteBuffer(binary));
}

function _decodeSendToRouteRequest(bb: ByteBuffer): SendToRouteRequest {
  let message: SendToRouteRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes payment_hash = 1;
      case 1: {
        message.payment_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string payment_hash_string = 2;
      case 2: {
        message.payment_hash_string = readString(bb, readVarint32(bb));
        break;
      }

      // optional reserved 3 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.3 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // optional Route route = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.route = _decodeRoute(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelAcceptRequest {
  node_pubkey?: Uint8Array;
  chain_hash?: Uint8Array;
  pending_chan_id?: Uint8Array;
  funding_amt?: Long;
  push_amt?: Long;
  dust_limit?: Long;
  max_value_in_flight?: Long;
  channel_reserve?: Long;
  min_htlc?: Long;
  fee_per_kw?: Long;
  csv_delay?: number;
  max_accepted_htlcs?: number;
  channel_flags?: number;
  commitment_type?: CommitmentType;
  wants_zero_conf?: boolean;
  wants_scid_alias?: boolean;
}

export function encodeChannelAcceptRequest(message: ChannelAcceptRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelAcceptRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelAcceptRequest(message: ChannelAcceptRequest, bb: ByteBuffer): void {
  // optional bytes node_pubkey = 1;
  let $node_pubkey = message.node_pubkey;
  if ($node_pubkey !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $node_pubkey.length), writeBytes(bb, $node_pubkey);
  }

  // optional bytes chain_hash = 2;
  let $chain_hash = message.chain_hash;
  if ($chain_hash !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $chain_hash.length), writeBytes(bb, $chain_hash);
  }

  // optional bytes pending_chan_id = 3;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional uint64 funding_amt = 4;
  let $funding_amt = message.funding_amt;
  if ($funding_amt !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $funding_amt);
  }

  // optional uint64 push_amt = 5;
  let $push_amt = message.push_amt;
  if ($push_amt !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $push_amt);
  }

  // optional uint64 dust_limit = 6;
  let $dust_limit = message.dust_limit;
  if ($dust_limit !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $dust_limit);
  }

  // optional uint64 max_value_in_flight = 7;
  let $max_value_in_flight = message.max_value_in_flight;
  if ($max_value_in_flight !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $max_value_in_flight);
  }

  // optional uint64 channel_reserve = 8;
  let $channel_reserve = message.channel_reserve;
  if ($channel_reserve !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $channel_reserve);
  }

  // optional uint64 min_htlc = 9;
  let $min_htlc = message.min_htlc;
  if ($min_htlc !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $min_htlc);
  }

  // optional uint64 fee_per_kw = 10;
  let $fee_per_kw = message.fee_per_kw;
  if ($fee_per_kw !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $fee_per_kw);
  }

  // optional uint32 csv_delay = 11;
  let $csv_delay = message.csv_delay;
  if ($csv_delay !== undefined) {
    writeVarint32(bb, 88);
    writeVarint32(bb, $csv_delay);
  }

  // optional uint32 max_accepted_htlcs = 12;
  let $max_accepted_htlcs = message.max_accepted_htlcs;
  if ($max_accepted_htlcs !== undefined) {
    writeVarint32(bb, 96);
    writeVarint32(bb, $max_accepted_htlcs);
  }

  // optional uint32 channel_flags = 13;
  let $channel_flags = message.channel_flags;
  if ($channel_flags !== undefined) {
    writeVarint32(bb, 104);
    writeVarint32(bb, $channel_flags);
  }

  // optional CommitmentType commitment_type = 14;
  let $commitment_type = message.commitment_type;
  if ($commitment_type !== undefined) {
    writeVarint32(bb, 112);
    writeVarint32(bb, encodeCommitmentType[$commitment_type]);
  }

  // optional bool wants_zero_conf = 15;
  let $wants_zero_conf = message.wants_zero_conf;
  if ($wants_zero_conf !== undefined) {
    writeVarint32(bb, 120);
    writeByte(bb, $wants_zero_conf ? 1 : 0);
  }

  // optional bool wants_scid_alias = 16;
  let $wants_scid_alias = message.wants_scid_alias;
  if ($wants_scid_alias !== undefined) {
    writeVarint32(bb, 128);
    writeByte(bb, $wants_scid_alias ? 1 : 0);
  }
}

export function decodeChannelAcceptRequest(binary: Uint8Array): ChannelAcceptRequest {
  return _decodeChannelAcceptRequest(wrapByteBuffer(binary));
}

function _decodeChannelAcceptRequest(bb: ByteBuffer): ChannelAcceptRequest {
  let message: ChannelAcceptRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes node_pubkey = 1;
      case 1: {
        message.node_pubkey = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes chain_hash = 2;
      case 2: {
        message.chain_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes pending_chan_id = 3;
      case 3: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint64 funding_amt = 4;
      case 4: {
        message.funding_amt = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 push_amt = 5;
      case 5: {
        message.push_amt = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 dust_limit = 6;
      case 6: {
        message.dust_limit = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 max_value_in_flight = 7;
      case 7: {
        message.max_value_in_flight = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 channel_reserve = 8;
      case 8: {
        message.channel_reserve = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 min_htlc = 9;
      case 9: {
        message.min_htlc = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 fee_per_kw = 10;
      case 10: {
        message.fee_per_kw = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 csv_delay = 11;
      case 11: {
        message.csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 max_accepted_htlcs = 12;
      case 12: {
        message.max_accepted_htlcs = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 channel_flags = 13;
      case 13: {
        message.channel_flags = readVarint32(bb) >>> 0;
        break;
      }

      // optional CommitmentType commitment_type = 14;
      case 14: {
        message.commitment_type = decodeCommitmentType[readVarint32(bb)];
        break;
      }

      // optional bool wants_zero_conf = 15;
      case 15: {
        message.wants_zero_conf = !!readByte(bb);
        break;
      }

      // optional bool wants_scid_alias = 16;
      case 16: {
        message.wants_scid_alias = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelAcceptResponse {
  accept?: boolean;
  pending_chan_id?: Uint8Array;
  error?: string;
  upfront_shutdown?: string;
  csv_delay?: number;
  reserve_sat?: Long;
  in_flight_max_msat?: Long;
  max_htlc_count?: number;
  min_htlc_in?: Long;
  min_accept_depth?: number;
  zero_conf?: boolean;
}

export function encodeChannelAcceptResponse(message: ChannelAcceptResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelAcceptResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelAcceptResponse(message: ChannelAcceptResponse, bb: ByteBuffer): void {
  // optional bool accept = 1;
  let $accept = message.accept;
  if ($accept !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $accept ? 1 : 0);
  }

  // optional bytes pending_chan_id = 2;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional string error = 3;
  let $error = message.error;
  if ($error !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $error);
  }

  // optional string upfront_shutdown = 4;
  let $upfront_shutdown = message.upfront_shutdown;
  if ($upfront_shutdown !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $upfront_shutdown);
  }

  // optional uint32 csv_delay = 5;
  let $csv_delay = message.csv_delay;
  if ($csv_delay !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $csv_delay);
  }

  // optional uint64 reserve_sat = 6;
  let $reserve_sat = message.reserve_sat;
  if ($reserve_sat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $reserve_sat);
  }

  // optional uint64 in_flight_max_msat = 7;
  let $in_flight_max_msat = message.in_flight_max_msat;
  if ($in_flight_max_msat !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $in_flight_max_msat);
  }

  // optional uint32 max_htlc_count = 8;
  let $max_htlc_count = message.max_htlc_count;
  if ($max_htlc_count !== undefined) {
    writeVarint32(bb, 64);
    writeVarint32(bb, $max_htlc_count);
  }

  // optional uint64 min_htlc_in = 9;
  let $min_htlc_in = message.min_htlc_in;
  if ($min_htlc_in !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $min_htlc_in);
  }

  // optional uint32 min_accept_depth = 10;
  let $min_accept_depth = message.min_accept_depth;
  if ($min_accept_depth !== undefined) {
    writeVarint32(bb, 80);
    writeVarint32(bb, $min_accept_depth);
  }

  // optional bool zero_conf = 11;
  let $zero_conf = message.zero_conf;
  if ($zero_conf !== undefined) {
    writeVarint32(bb, 88);
    writeByte(bb, $zero_conf ? 1 : 0);
  }
}

export function decodeChannelAcceptResponse(binary: Uint8Array): ChannelAcceptResponse {
  return _decodeChannelAcceptResponse(wrapByteBuffer(binary));
}

function _decodeChannelAcceptResponse(bb: ByteBuffer): ChannelAcceptResponse {
  let message: ChannelAcceptResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool accept = 1;
      case 1: {
        message.accept = !!readByte(bb);
        break;
      }

      // optional bytes pending_chan_id = 2;
      case 2: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string error = 3;
      case 3: {
        message.error = readString(bb, readVarint32(bb));
        break;
      }

      // optional string upfront_shutdown = 4;
      case 4: {
        message.upfront_shutdown = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 csv_delay = 5;
      case 5: {
        message.csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 reserve_sat = 6;
      case 6: {
        message.reserve_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 in_flight_max_msat = 7;
      case 7: {
        message.in_flight_max_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 max_htlc_count = 8;
      case 8: {
        message.max_htlc_count = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 min_htlc_in = 9;
      case 9: {
        message.min_htlc_in = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 min_accept_depth = 10;
      case 10: {
        message.min_accept_depth = readVarint32(bb) >>> 0;
        break;
      }

      // optional bool zero_conf = 11;
      case 11: {
        message.zero_conf = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelPoint {
  funding_txid_bytes?: Uint8Array;
  funding_txid_str?: string;
  output_index?: number;
}

export function encodeChannelPoint(message: ChannelPoint): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelPoint(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelPoint(message: ChannelPoint, bb: ByteBuffer): void {
  // optional bytes funding_txid_bytes = 1;
  let $funding_txid_bytes = message.funding_txid_bytes;
  if ($funding_txid_bytes !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $funding_txid_bytes.length), writeBytes(bb, $funding_txid_bytes);
  }

  // optional string funding_txid_str = 2;
  let $funding_txid_str = message.funding_txid_str;
  if ($funding_txid_str !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $funding_txid_str);
  }

  // optional uint32 output_index = 3;
  let $output_index = message.output_index;
  if ($output_index !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $output_index);
  }
}

export function decodeChannelPoint(binary: Uint8Array): ChannelPoint {
  return _decodeChannelPoint(wrapByteBuffer(binary));
}

function _decodeChannelPoint(bb: ByteBuffer): ChannelPoint {
  let message: ChannelPoint = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes funding_txid_bytes = 1;
      case 1: {
        message.funding_txid_bytes = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string funding_txid_str = 2;
      case 2: {
        message.funding_txid_str = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 output_index = 3;
      case 3: {
        message.output_index = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface OutPoint {
  txid_bytes?: Uint8Array;
  txid_str?: string;
  output_index?: number;
}

export function encodeOutPoint(message: OutPoint): Uint8Array {
  let bb = popByteBuffer();
  _encodeOutPoint(message, bb);
  return toUint8Array(bb);
}

function _encodeOutPoint(message: OutPoint, bb: ByteBuffer): void {
  // optional bytes txid_bytes = 1;
  let $txid_bytes = message.txid_bytes;
  if ($txid_bytes !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $txid_bytes.length), writeBytes(bb, $txid_bytes);
  }

  // optional string txid_str = 2;
  let $txid_str = message.txid_str;
  if ($txid_str !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $txid_str);
  }

  // optional uint32 output_index = 3;
  let $output_index = message.output_index;
  if ($output_index !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $output_index);
  }
}

export function decodeOutPoint(binary: Uint8Array): OutPoint {
  return _decodeOutPoint(wrapByteBuffer(binary));
}

function _decodeOutPoint(bb: ByteBuffer): OutPoint {
  let message: OutPoint = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes txid_bytes = 1;
      case 1: {
        message.txid_bytes = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string txid_str = 2;
      case 2: {
        message.txid_str = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 output_index = 3;
      case 3: {
        message.output_index = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PreviousOutPoint {
  outpoint?: string;
  is_our_output?: boolean;
}

export function encodePreviousOutPoint(message: PreviousOutPoint): Uint8Array {
  let bb = popByteBuffer();
  _encodePreviousOutPoint(message, bb);
  return toUint8Array(bb);
}

function _encodePreviousOutPoint(message: PreviousOutPoint, bb: ByteBuffer): void {
  // optional string outpoint = 1;
  let $outpoint = message.outpoint;
  if ($outpoint !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $outpoint);
  }

  // optional bool is_our_output = 2;
  let $is_our_output = message.is_our_output;
  if ($is_our_output !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $is_our_output ? 1 : 0);
  }
}

export function decodePreviousOutPoint(binary: Uint8Array): PreviousOutPoint {
  return _decodePreviousOutPoint(wrapByteBuffer(binary));
}

function _decodePreviousOutPoint(bb: ByteBuffer): PreviousOutPoint {
  let message: PreviousOutPoint = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string outpoint = 1;
      case 1: {
        message.outpoint = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool is_our_output = 2;
      case 2: {
        message.is_our_output = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface LightningAddress {
  pubkey?: string;
  host?: string;
}

export function encodeLightningAddress(message: LightningAddress): Uint8Array {
  let bb = popByteBuffer();
  _encodeLightningAddress(message, bb);
  return toUint8Array(bb);
}

function _encodeLightningAddress(message: LightningAddress, bb: ByteBuffer): void {
  // optional string pubkey = 1;
  let $pubkey = message.pubkey;
  if ($pubkey !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pubkey);
  }

  // optional string host = 2;
  let $host = message.host;
  if ($host !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $host);
  }
}

export function decodeLightningAddress(binary: Uint8Array): LightningAddress {
  return _decodeLightningAddress(wrapByteBuffer(binary));
}

function _decodeLightningAddress(bb: ByteBuffer): LightningAddress {
  let message: LightningAddress = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pubkey = 1;
      case 1: {
        message.pubkey = readString(bb, readVarint32(bb));
        break;
      }

      // optional string host = 2;
      case 2: {
        message.host = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface EstimateFeeRequest {
  AddrToAmount?: { [key: string]: Long };
  target_conf?: number;
  min_confs?: number;
  spend_unconfirmed?: boolean;
}

export function encodeEstimateFeeRequest(message: EstimateFeeRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeEstimateFeeRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeEstimateFeeRequest(message: EstimateFeeRequest, bb: ByteBuffer): void {
  // optional map<string, int64> AddrToAmount = 1;
  let map$AddrToAmount = message.AddrToAmount;
  if (map$AddrToAmount !== undefined) {
    for (let key in map$AddrToAmount) {
      let nested = popByteBuffer();
      let value = map$AddrToAmount[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 16);
      writeVarint64(nested, value);
      writeVarint32(bb, 10);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional int32 target_conf = 2;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional int32 min_confs = 3;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional bool spend_unconfirmed = 4;
  let $spend_unconfirmed = message.spend_unconfirmed;
  if ($spend_unconfirmed !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $spend_unconfirmed ? 1 : 0);
  }
}

export function decodeEstimateFeeRequest(binary: Uint8Array): EstimateFeeRequest {
  return _decodeEstimateFeeRequest(wrapByteBuffer(binary));
}

function _decodeEstimateFeeRequest(bb: ByteBuffer): EstimateFeeRequest {
  let message: EstimateFeeRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional map<string, int64> AddrToAmount = 1;
      case 1: {
        let values = message.AddrToAmount || (message.AddrToAmount = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: Long | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              value = readVarint64(bb, /* unsigned */ false);
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: AddrToAmount");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional int32 target_conf = 2;
      case 2: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional int32 min_confs = 3;
      case 3: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional bool spend_unconfirmed = 4;
      case 4: {
        message.spend_unconfirmed = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface EstimateFeeResponse {
  fee_sat?: Long;
  feerate_sat_per_byte?: Long;
  sat_per_vbyte?: Long;
}

export function encodeEstimateFeeResponse(message: EstimateFeeResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeEstimateFeeResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeEstimateFeeResponse(message: EstimateFeeResponse, bb: ByteBuffer): void {
  // optional int64 fee_sat = 1;
  let $fee_sat = message.fee_sat;
  if ($fee_sat !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $fee_sat);
  }

  // optional int64 feerate_sat_per_byte = 2;
  let $feerate_sat_per_byte = message.feerate_sat_per_byte;
  if ($feerate_sat_per_byte !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $feerate_sat_per_byte);
  }

  // optional uint64 sat_per_vbyte = 3;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $sat_per_vbyte);
  }
}

export function decodeEstimateFeeResponse(binary: Uint8Array): EstimateFeeResponse {
  return _decodeEstimateFeeResponse(wrapByteBuffer(binary));
}

function _decodeEstimateFeeResponse(bb: ByteBuffer): EstimateFeeResponse {
  let message: EstimateFeeResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 fee_sat = 1;
      case 1: {
        message.fee_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 feerate_sat_per_byte = 2;
      case 2: {
        message.feerate_sat_per_byte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint64 sat_per_vbyte = 3;
      case 3: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendManyRequest {
  AddrToAmount?: { [key: string]: Long };
  target_conf?: number;
  sat_per_vbyte?: Long;
  sat_per_byte?: Long;
  label?: string;
  min_confs?: number;
  spend_unconfirmed?: boolean;
}

export function encodeSendManyRequest(message: SendManyRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendManyRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSendManyRequest(message: SendManyRequest, bb: ByteBuffer): void {
  // optional map<string, int64> AddrToAmount = 1;
  let map$AddrToAmount = message.AddrToAmount;
  if (map$AddrToAmount !== undefined) {
    for (let key in map$AddrToAmount) {
      let nested = popByteBuffer();
      let value = map$AddrToAmount[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 16);
      writeVarint64(nested, value);
      writeVarint32(bb, 10);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional int32 target_conf = 3;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional uint64 sat_per_vbyte = 4;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $sat_per_vbyte);
  }

  // optional int64 sat_per_byte = 5;
  let $sat_per_byte = message.sat_per_byte;
  if ($sat_per_byte !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $sat_per_byte);
  }

  // optional string label = 6;
  let $label = message.label;
  if ($label !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $label);
  }

  // optional int32 min_confs = 7;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional bool spend_unconfirmed = 8;
  let $spend_unconfirmed = message.spend_unconfirmed;
  if ($spend_unconfirmed !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $spend_unconfirmed ? 1 : 0);
  }
}

export function decodeSendManyRequest(binary: Uint8Array): SendManyRequest {
  return _decodeSendManyRequest(wrapByteBuffer(binary));
}

function _decodeSendManyRequest(bb: ByteBuffer): SendManyRequest {
  let message: SendManyRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional map<string, int64> AddrToAmount = 1;
      case 1: {
        let values = message.AddrToAmount || (message.AddrToAmount = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: Long | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              value = readVarint64(bb, /* unsigned */ false);
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: AddrToAmount");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional int32 target_conf = 3;
      case 3: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional uint64 sat_per_vbyte = 4;
      case 4: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 sat_per_byte = 5;
      case 5: {
        message.sat_per_byte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string label = 6;
      case 6: {
        message.label = readString(bb, readVarint32(bb));
        break;
      }

      // optional int32 min_confs = 7;
      case 7: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional bool spend_unconfirmed = 8;
      case 8: {
        message.spend_unconfirmed = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendManyResponse {
  txid?: string;
}

export function encodeSendManyResponse(message: SendManyResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendManyResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeSendManyResponse(message: SendManyResponse, bb: ByteBuffer): void {
  // optional string txid = 1;
  let $txid = message.txid;
  if ($txid !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $txid);
  }
}

export function decodeSendManyResponse(binary: Uint8Array): SendManyResponse {
  return _decodeSendManyResponse(wrapByteBuffer(binary));
}

function _decodeSendManyResponse(bb: ByteBuffer): SendManyResponse {
  let message: SendManyResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string txid = 1;
      case 1: {
        message.txid = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendCoinsRequest {
  addr?: string;
  amount?: Long;
  target_conf?: number;
  sat_per_vbyte?: Long;
  sat_per_byte?: Long;
  send_all?: boolean;
  label?: string;
  min_confs?: number;
  spend_unconfirmed?: boolean;
}

export function encodeSendCoinsRequest(message: SendCoinsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendCoinsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSendCoinsRequest(message: SendCoinsRequest, bb: ByteBuffer): void {
  // optional string addr = 1;
  let $addr = message.addr;
  if ($addr !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $addr);
  }

  // optional int64 amount = 2;
  let $amount = message.amount;
  if ($amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $amount);
  }

  // optional int32 target_conf = 3;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional uint64 sat_per_vbyte = 4;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $sat_per_vbyte);
  }

  // optional int64 sat_per_byte = 5;
  let $sat_per_byte = message.sat_per_byte;
  if ($sat_per_byte !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $sat_per_byte);
  }

  // optional bool send_all = 6;
  let $send_all = message.send_all;
  if ($send_all !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $send_all ? 1 : 0);
  }

  // optional string label = 7;
  let $label = message.label;
  if ($label !== undefined) {
    writeVarint32(bb, 58);
    writeString(bb, $label);
  }

  // optional int32 min_confs = 8;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional bool spend_unconfirmed = 9;
  let $spend_unconfirmed = message.spend_unconfirmed;
  if ($spend_unconfirmed !== undefined) {
    writeVarint32(bb, 72);
    writeByte(bb, $spend_unconfirmed ? 1 : 0);
  }
}

export function decodeSendCoinsRequest(binary: Uint8Array): SendCoinsRequest {
  return _decodeSendCoinsRequest(wrapByteBuffer(binary));
}

function _decodeSendCoinsRequest(bb: ByteBuffer): SendCoinsRequest {
  let message: SendCoinsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string addr = 1;
      case 1: {
        message.addr = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 amount = 2;
      case 2: {
        message.amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int32 target_conf = 3;
      case 3: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional uint64 sat_per_vbyte = 4;
      case 4: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 sat_per_byte = 5;
      case 5: {
        message.sat_per_byte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool send_all = 6;
      case 6: {
        message.send_all = !!readByte(bb);
        break;
      }

      // optional string label = 7;
      case 7: {
        message.label = readString(bb, readVarint32(bb));
        break;
      }

      // optional int32 min_confs = 8;
      case 8: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional bool spend_unconfirmed = 9;
      case 9: {
        message.spend_unconfirmed = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SendCoinsResponse {
  txid?: string;
}

export function encodeSendCoinsResponse(message: SendCoinsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeSendCoinsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeSendCoinsResponse(message: SendCoinsResponse, bb: ByteBuffer): void {
  // optional string txid = 1;
  let $txid = message.txid;
  if ($txid !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $txid);
  }
}

export function decodeSendCoinsResponse(binary: Uint8Array): SendCoinsResponse {
  return _decodeSendCoinsResponse(wrapByteBuffer(binary));
}

function _decodeSendCoinsResponse(bb: ByteBuffer): SendCoinsResponse {
  let message: SendCoinsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string txid = 1;
      case 1: {
        message.txid = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListUnspentRequest {
  min_confs?: number;
  max_confs?: number;
  account?: string;
}

export function encodeListUnspentRequest(message: ListUnspentRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListUnspentRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListUnspentRequest(message: ListUnspentRequest, bb: ByteBuffer): void {
  // optional int32 min_confs = 1;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional int32 max_confs = 2;
  let $max_confs = message.max_confs;
  if ($max_confs !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($max_confs));
  }

  // optional string account = 3;
  let $account = message.account;
  if ($account !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $account);
  }
}

export function decodeListUnspentRequest(binary: Uint8Array): ListUnspentRequest {
  return _decodeListUnspentRequest(wrapByteBuffer(binary));
}

function _decodeListUnspentRequest(bb: ByteBuffer): ListUnspentRequest {
  let message: ListUnspentRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int32 min_confs = 1;
      case 1: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional int32 max_confs = 2;
      case 2: {
        message.max_confs = readVarint32(bb);
        break;
      }

      // optional string account = 3;
      case 3: {
        message.account = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListUnspentResponse {
  utxos?: Utxo[];
}

export function encodeListUnspentResponse(message: ListUnspentResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListUnspentResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListUnspentResponse(message: ListUnspentResponse, bb: ByteBuffer): void {
  // repeated Utxo utxos = 1;
  let array$utxos = message.utxos;
  if (array$utxos !== undefined) {
    for (let value of array$utxos) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeUtxo(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeListUnspentResponse(binary: Uint8Array): ListUnspentResponse {
  return _decodeListUnspentResponse(wrapByteBuffer(binary));
}

function _decodeListUnspentResponse(bb: ByteBuffer): ListUnspentResponse {
  let message: ListUnspentResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Utxo utxos = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.utxos || (message.utxos = []);
        values.push(_decodeUtxo(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NewAddressRequest {
  type?: AddressType;
  account?: string;
}

export function encodeNewAddressRequest(message: NewAddressRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeNewAddressRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeNewAddressRequest(message: NewAddressRequest, bb: ByteBuffer): void {
  // optional AddressType type = 1;
  let $type = message.type;
  if ($type !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, encodeAddressType[$type]);
  }

  // optional string account = 2;
  let $account = message.account;
  if ($account !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $account);
  }
}

export function decodeNewAddressRequest(binary: Uint8Array): NewAddressRequest {
  return _decodeNewAddressRequest(wrapByteBuffer(binary));
}

function _decodeNewAddressRequest(bb: ByteBuffer): NewAddressRequest {
  let message: NewAddressRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional AddressType type = 1;
      case 1: {
        message.type = decodeAddressType[readVarint32(bb)];
        break;
      }

      // optional string account = 2;
      case 2: {
        message.account = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NewAddressResponse {
  address?: string;
}

export function encodeNewAddressResponse(message: NewAddressResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeNewAddressResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeNewAddressResponse(message: NewAddressResponse, bb: ByteBuffer): void {
  // optional string address = 1;
  let $address = message.address;
  if ($address !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $address);
  }
}

export function decodeNewAddressResponse(binary: Uint8Array): NewAddressResponse {
  return _decodeNewAddressResponse(wrapByteBuffer(binary));
}

function _decodeNewAddressResponse(bb: ByteBuffer): NewAddressResponse {
  let message: NewAddressResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string address = 1;
      case 1: {
        message.address = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SignMessageRequest {
  msg?: Uint8Array;
  single_hash?: boolean;
}

export function encodeSignMessageRequest(message: SignMessageRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeSignMessageRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeSignMessageRequest(message: SignMessageRequest, bb: ByteBuffer): void {
  // optional bytes msg = 1;
  let $msg = message.msg;
  if ($msg !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $msg.length), writeBytes(bb, $msg);
  }

  // optional bool single_hash = 2;
  let $single_hash = message.single_hash;
  if ($single_hash !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $single_hash ? 1 : 0);
  }
}

export function decodeSignMessageRequest(binary: Uint8Array): SignMessageRequest {
  return _decodeSignMessageRequest(wrapByteBuffer(binary));
}

function _decodeSignMessageRequest(bb: ByteBuffer): SignMessageRequest {
  let message: SignMessageRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes msg = 1;
      case 1: {
        message.msg = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool single_hash = 2;
      case 2: {
        message.single_hash = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SignMessageResponse {
  signature?: string;
}

export function encodeSignMessageResponse(message: SignMessageResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeSignMessageResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeSignMessageResponse(message: SignMessageResponse, bb: ByteBuffer): void {
  // optional string signature = 1;
  let $signature = message.signature;
  if ($signature !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $signature);
  }
}

export function decodeSignMessageResponse(binary: Uint8Array): SignMessageResponse {
  return _decodeSignMessageResponse(wrapByteBuffer(binary));
}

function _decodeSignMessageResponse(bb: ByteBuffer): SignMessageResponse {
  let message: SignMessageResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string signature = 1;
      case 1: {
        message.signature = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface VerifyMessageRequest {
  msg?: Uint8Array;
  signature?: string;
}

export function encodeVerifyMessageRequest(message: VerifyMessageRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeVerifyMessageRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeVerifyMessageRequest(message: VerifyMessageRequest, bb: ByteBuffer): void {
  // optional bytes msg = 1;
  let $msg = message.msg;
  if ($msg !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $msg.length), writeBytes(bb, $msg);
  }

  // optional string signature = 2;
  let $signature = message.signature;
  if ($signature !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $signature);
  }
}

export function decodeVerifyMessageRequest(binary: Uint8Array): VerifyMessageRequest {
  return _decodeVerifyMessageRequest(wrapByteBuffer(binary));
}

function _decodeVerifyMessageRequest(bb: ByteBuffer): VerifyMessageRequest {
  let message: VerifyMessageRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes msg = 1;
      case 1: {
        message.msg = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string signature = 2;
      case 2: {
        message.signature = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface VerifyMessageResponse {
  valid?: boolean;
  pubkey?: string;
}

export function encodeVerifyMessageResponse(message: VerifyMessageResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeVerifyMessageResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeVerifyMessageResponse(message: VerifyMessageResponse, bb: ByteBuffer): void {
  // optional bool valid = 1;
  let $valid = message.valid;
  if ($valid !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $valid ? 1 : 0);
  }

  // optional string pubkey = 2;
  let $pubkey = message.pubkey;
  if ($pubkey !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $pubkey);
  }
}

export function decodeVerifyMessageResponse(binary: Uint8Array): VerifyMessageResponse {
  return _decodeVerifyMessageResponse(wrapByteBuffer(binary));
}

function _decodeVerifyMessageResponse(bb: ByteBuffer): VerifyMessageResponse {
  let message: VerifyMessageResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool valid = 1;
      case 1: {
        message.valid = !!readByte(bb);
        break;
      }

      // optional string pubkey = 2;
      case 2: {
        message.pubkey = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ConnectPeerRequest {
  addr?: LightningAddress;
  perm?: boolean;
  timeout?: Long;
}

export function encodeConnectPeerRequest(message: ConnectPeerRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeConnectPeerRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeConnectPeerRequest(message: ConnectPeerRequest, bb: ByteBuffer): void {
  // optional LightningAddress addr = 1;
  let $addr = message.addr;
  if ($addr !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeLightningAddress($addr, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bool perm = 2;
  let $perm = message.perm;
  if ($perm !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $perm ? 1 : 0);
  }

  // optional uint64 timeout = 3;
  let $timeout = message.timeout;
  if ($timeout !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $timeout);
  }
}

export function decodeConnectPeerRequest(binary: Uint8Array): ConnectPeerRequest {
  return _decodeConnectPeerRequest(wrapByteBuffer(binary));
}

function _decodeConnectPeerRequest(bb: ByteBuffer): ConnectPeerRequest {
  let message: ConnectPeerRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional LightningAddress addr = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.addr = _decodeLightningAddress(bb);
        bb.limit = limit;
        break;
      }

      // optional bool perm = 2;
      case 2: {
        message.perm = !!readByte(bb);
        break;
      }

      // optional uint64 timeout = 3;
      case 3: {
        message.timeout = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ConnectPeerResponse {
}

export function encodeConnectPeerResponse(message: ConnectPeerResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeConnectPeerResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeConnectPeerResponse(message: ConnectPeerResponse, bb: ByteBuffer): void {
}

export function decodeConnectPeerResponse(binary: Uint8Array): ConnectPeerResponse {
  return _decodeConnectPeerResponse(wrapByteBuffer(binary));
}

function _decodeConnectPeerResponse(bb: ByteBuffer): ConnectPeerResponse {
  let message: ConnectPeerResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DisconnectPeerRequest {
  pub_key?: string;
}

export function encodeDisconnectPeerRequest(message: DisconnectPeerRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeDisconnectPeerRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeDisconnectPeerRequest(message: DisconnectPeerRequest, bb: ByteBuffer): void {
  // optional string pub_key = 1;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pub_key);
  }
}

export function decodeDisconnectPeerRequest(binary: Uint8Array): DisconnectPeerRequest {
  return _decodeDisconnectPeerRequest(wrapByteBuffer(binary));
}

function _decodeDisconnectPeerRequest(bb: ByteBuffer): DisconnectPeerRequest {
  let message: DisconnectPeerRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pub_key = 1;
      case 1: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DisconnectPeerResponse {
}

export function encodeDisconnectPeerResponse(message: DisconnectPeerResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeDisconnectPeerResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeDisconnectPeerResponse(message: DisconnectPeerResponse, bb: ByteBuffer): void {
}

export function decodeDisconnectPeerResponse(binary: Uint8Array): DisconnectPeerResponse {
  return _decodeDisconnectPeerResponse(wrapByteBuffer(binary));
}

function _decodeDisconnectPeerResponse(bb: ByteBuffer): DisconnectPeerResponse {
  let message: DisconnectPeerResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface HTLC {
  incoming?: boolean;
  amount?: Long;
  hash_lock?: Uint8Array;
  expiration_height?: number;
  htlc_index?: Long;
  forwarding_channel?: Long;
  forwarding_htlc_index?: Long;
}

export function encodeHTLC(message: HTLC): Uint8Array {
  let bb = popByteBuffer();
  _encodeHTLC(message, bb);
  return toUint8Array(bb);
}

function _encodeHTLC(message: HTLC, bb: ByteBuffer): void {
  // optional bool incoming = 1;
  let $incoming = message.incoming;
  if ($incoming !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $incoming ? 1 : 0);
  }

  // optional int64 amount = 2;
  let $amount = message.amount;
  if ($amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $amount);
  }

  // optional bytes hash_lock = 3;
  let $hash_lock = message.hash_lock;
  if ($hash_lock !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $hash_lock.length), writeBytes(bb, $hash_lock);
  }

  // optional uint32 expiration_height = 4;
  let $expiration_height = message.expiration_height;
  if ($expiration_height !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $expiration_height);
  }

  // optional uint64 htlc_index = 5;
  let $htlc_index = message.htlc_index;
  if ($htlc_index !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $htlc_index);
  }

  // optional uint64 forwarding_channel = 6;
  let $forwarding_channel = message.forwarding_channel;
  if ($forwarding_channel !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $forwarding_channel);
  }

  // optional uint64 forwarding_htlc_index = 7;
  let $forwarding_htlc_index = message.forwarding_htlc_index;
  if ($forwarding_htlc_index !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $forwarding_htlc_index);
  }
}

export function decodeHTLC(binary: Uint8Array): HTLC {
  return _decodeHTLC(wrapByteBuffer(binary));
}

function _decodeHTLC(bb: ByteBuffer): HTLC {
  let message: HTLC = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool incoming = 1;
      case 1: {
        message.incoming = !!readByte(bb);
        break;
      }

      // optional int64 amount = 2;
      case 2: {
        message.amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bytes hash_lock = 3;
      case 3: {
        message.hash_lock = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 expiration_height = 4;
      case 4: {
        message.expiration_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 htlc_index = 5;
      case 5: {
        message.htlc_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 forwarding_channel = 6;
      case 6: {
        message.forwarding_channel = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 forwarding_htlc_index = 7;
      case 7: {
        message.forwarding_htlc_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelConstraints {
  csv_delay?: number;
  chan_reserve_sat?: Long;
  dust_limit_sat?: Long;
  max_pending_amt_msat?: Long;
  min_htlc_msat?: Long;
  max_accepted_htlcs?: number;
}

export function encodeChannelConstraints(message: ChannelConstraints): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelConstraints(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelConstraints(message: ChannelConstraints, bb: ByteBuffer): void {
  // optional uint32 csv_delay = 1;
  let $csv_delay = message.csv_delay;
  if ($csv_delay !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, $csv_delay);
  }

  // optional uint64 chan_reserve_sat = 2;
  let $chan_reserve_sat = message.chan_reserve_sat;
  if ($chan_reserve_sat !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $chan_reserve_sat);
  }

  // optional uint64 dust_limit_sat = 3;
  let $dust_limit_sat = message.dust_limit_sat;
  if ($dust_limit_sat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $dust_limit_sat);
  }

  // optional uint64 max_pending_amt_msat = 4;
  let $max_pending_amt_msat = message.max_pending_amt_msat;
  if ($max_pending_amt_msat !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $max_pending_amt_msat);
  }

  // optional uint64 min_htlc_msat = 5;
  let $min_htlc_msat = message.min_htlc_msat;
  if ($min_htlc_msat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $min_htlc_msat);
  }

  // optional uint32 max_accepted_htlcs = 6;
  let $max_accepted_htlcs = message.max_accepted_htlcs;
  if ($max_accepted_htlcs !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $max_accepted_htlcs);
  }
}

export function decodeChannelConstraints(binary: Uint8Array): ChannelConstraints {
  return _decodeChannelConstraints(wrapByteBuffer(binary));
}

function _decodeChannelConstraints(bb: ByteBuffer): ChannelConstraints {
  let message: ChannelConstraints = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint32 csv_delay = 1;
      case 1: {
        message.csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 chan_reserve_sat = 2;
      case 2: {
        message.chan_reserve_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 dust_limit_sat = 3;
      case 3: {
        message.dust_limit_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 max_pending_amt_msat = 4;
      case 4: {
        message.max_pending_amt_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 min_htlc_msat = 5;
      case 5: {
        message.min_htlc_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 max_accepted_htlcs = 6;
      case 6: {
        message.max_accepted_htlcs = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Channel {
  active?: boolean;
  remote_pubkey?: string;
  channel_point?: string;
  chan_id?: Long;
  capacity?: Long;
  local_balance?: Long;
  remote_balance?: Long;
  commit_fee?: Long;
  commit_weight?: Long;
  fee_per_kw?: Long;
  unsettled_balance?: Long;
  total_satoshis_sent?: Long;
  total_satoshis_received?: Long;
  num_updates?: Long;
  pending_htlcs?: HTLC[];
  csv_delay?: number;
  private?: boolean;
  initiator?: boolean;
  chan_status_flags?: string;
  local_chan_reserve_sat?: Long;
  remote_chan_reserve_sat?: Long;
  static_remote_key?: boolean;
  commitment_type?: CommitmentType;
  lifetime?: Long;
  uptime?: Long;
  close_address?: string;
  push_amount_sat?: Long;
  thaw_height?: number;
  local_constraints?: ChannelConstraints;
  remote_constraints?: ChannelConstraints;
  alias_scids?: Long[];
  zero_conf?: boolean;
  zero_conf_confirmed_scid?: Long;
  peer_alias?: string;
  peer_scid_alias?: Long;
  memo?: string;
}

export function encodeChannel(message: Channel): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannel(message, bb);
  return toUint8Array(bb);
}

function _encodeChannel(message: Channel, bb: ByteBuffer): void {
  // optional bool active = 1;
  let $active = message.active;
  if ($active !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $active ? 1 : 0);
  }

  // optional string remote_pubkey = 2;
  let $remote_pubkey = message.remote_pubkey;
  if ($remote_pubkey !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $remote_pubkey);
  }

  // optional string channel_point = 3;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $channel_point);
  }

  // optional uint64 chan_id = 4;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $chan_id);
  }

  // optional int64 capacity = 5;
  let $capacity = message.capacity;
  if ($capacity !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $capacity);
  }

  // optional int64 local_balance = 6;
  let $local_balance = message.local_balance;
  if ($local_balance !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $local_balance);
  }

  // optional int64 remote_balance = 7;
  let $remote_balance = message.remote_balance;
  if ($remote_balance !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $remote_balance);
  }

  // optional int64 commit_fee = 8;
  let $commit_fee = message.commit_fee;
  if ($commit_fee !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $commit_fee);
  }

  // optional int64 commit_weight = 9;
  let $commit_weight = message.commit_weight;
  if ($commit_weight !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $commit_weight);
  }

  // optional int64 fee_per_kw = 10;
  let $fee_per_kw = message.fee_per_kw;
  if ($fee_per_kw !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $fee_per_kw);
  }

  // optional int64 unsettled_balance = 11;
  let $unsettled_balance = message.unsettled_balance;
  if ($unsettled_balance !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $unsettled_balance);
  }

  // optional int64 total_satoshis_sent = 12;
  let $total_satoshis_sent = message.total_satoshis_sent;
  if ($total_satoshis_sent !== undefined) {
    writeVarint32(bb, 96);
    writeVarint64(bb, $total_satoshis_sent);
  }

  // optional int64 total_satoshis_received = 13;
  let $total_satoshis_received = message.total_satoshis_received;
  if ($total_satoshis_received !== undefined) {
    writeVarint32(bb, 104);
    writeVarint64(bb, $total_satoshis_received);
  }

  // optional uint64 num_updates = 14;
  let $num_updates = message.num_updates;
  if ($num_updates !== undefined) {
    writeVarint32(bb, 112);
    writeVarint64(bb, $num_updates);
  }

  // repeated HTLC pending_htlcs = 15;
  let array$pending_htlcs = message.pending_htlcs;
  if (array$pending_htlcs !== undefined) {
    for (let value of array$pending_htlcs) {
      writeVarint32(bb, 122);
      let nested = popByteBuffer();
      _encodeHTLC(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint32 csv_delay = 16;
  let $csv_delay = message.csv_delay;
  if ($csv_delay !== undefined) {
    writeVarint32(bb, 128);
    writeVarint32(bb, $csv_delay);
  }

  // optional bool private = 17;
  let $private = message.private;
  if ($private !== undefined) {
    writeVarint32(bb, 136);
    writeByte(bb, $private ? 1 : 0);
  }

  // optional bool initiator = 18;
  let $initiator = message.initiator;
  if ($initiator !== undefined) {
    writeVarint32(bb, 144);
    writeByte(bb, $initiator ? 1 : 0);
  }

  // optional string chan_status_flags = 19;
  let $chan_status_flags = message.chan_status_flags;
  if ($chan_status_flags !== undefined) {
    writeVarint32(bb, 154);
    writeString(bb, $chan_status_flags);
  }

  // optional int64 local_chan_reserve_sat = 20;
  let $local_chan_reserve_sat = message.local_chan_reserve_sat;
  if ($local_chan_reserve_sat !== undefined) {
    writeVarint32(bb, 160);
    writeVarint64(bb, $local_chan_reserve_sat);
  }

  // optional int64 remote_chan_reserve_sat = 21;
  let $remote_chan_reserve_sat = message.remote_chan_reserve_sat;
  if ($remote_chan_reserve_sat !== undefined) {
    writeVarint32(bb, 168);
    writeVarint64(bb, $remote_chan_reserve_sat);
  }

  // optional bool static_remote_key = 22;
  let $static_remote_key = message.static_remote_key;
  if ($static_remote_key !== undefined) {
    writeVarint32(bb, 176);
    writeByte(bb, $static_remote_key ? 1 : 0);
  }

  // optional CommitmentType commitment_type = 26;
  let $commitment_type = message.commitment_type;
  if ($commitment_type !== undefined) {
    writeVarint32(bb, 208);
    writeVarint32(bb, encodeCommitmentType[$commitment_type]);
  }

  // optional int64 lifetime = 23;
  let $lifetime = message.lifetime;
  if ($lifetime !== undefined) {
    writeVarint32(bb, 184);
    writeVarint64(bb, $lifetime);
  }

  // optional int64 uptime = 24;
  let $uptime = message.uptime;
  if ($uptime !== undefined) {
    writeVarint32(bb, 192);
    writeVarint64(bb, $uptime);
  }

  // optional string close_address = 25;
  let $close_address = message.close_address;
  if ($close_address !== undefined) {
    writeVarint32(bb, 202);
    writeString(bb, $close_address);
  }

  // optional uint64 push_amount_sat = 27;
  let $push_amount_sat = message.push_amount_sat;
  if ($push_amount_sat !== undefined) {
    writeVarint32(bb, 216);
    writeVarint64(bb, $push_amount_sat);
  }

  // optional uint32 thaw_height = 28;
  let $thaw_height = message.thaw_height;
  if ($thaw_height !== undefined) {
    writeVarint32(bb, 224);
    writeVarint32(bb, $thaw_height);
  }

  // optional ChannelConstraints local_constraints = 29;
  let $local_constraints = message.local_constraints;
  if ($local_constraints !== undefined) {
    writeVarint32(bb, 234);
    let nested = popByteBuffer();
    _encodeChannelConstraints($local_constraints, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelConstraints remote_constraints = 30;
  let $remote_constraints = message.remote_constraints;
  if ($remote_constraints !== undefined) {
    writeVarint32(bb, 242);
    let nested = popByteBuffer();
    _encodeChannelConstraints($remote_constraints, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // repeated uint64 alias_scids = 31;
  let array$alias_scids = message.alias_scids;
  if (array$alias_scids !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$alias_scids) {
      writeVarint64(packed, value);
    }
    writeVarint32(bb, 250);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }

  // optional bool zero_conf = 32;
  let $zero_conf = message.zero_conf;
  if ($zero_conf !== undefined) {
    writeVarint32(bb, 256);
    writeByte(bb, $zero_conf ? 1 : 0);
  }

  // optional uint64 zero_conf_confirmed_scid = 33;
  let $zero_conf_confirmed_scid = message.zero_conf_confirmed_scid;
  if ($zero_conf_confirmed_scid !== undefined) {
    writeVarint32(bb, 264);
    writeVarint64(bb, $zero_conf_confirmed_scid);
  }

  // optional string peer_alias = 34;
  let $peer_alias = message.peer_alias;
  if ($peer_alias !== undefined) {
    writeVarint32(bb, 274);
    writeString(bb, $peer_alias);
  }

  // optional uint64 peer_scid_alias = 35;
  let $peer_scid_alias = message.peer_scid_alias;
  if ($peer_scid_alias !== undefined) {
    writeVarint32(bb, 280);
    writeVarint64(bb, $peer_scid_alias);
  }

  // optional string memo = 36;
  let $memo = message.memo;
  if ($memo !== undefined) {
    writeVarint32(bb, 290);
    writeString(bb, $memo);
  }
}

export function decodeChannel(binary: Uint8Array): Channel {
  return _decodeChannel(wrapByteBuffer(binary));
}

function _decodeChannel(bb: ByteBuffer): Channel {
  let message: Channel = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool active = 1;
      case 1: {
        message.active = !!readByte(bb);
        break;
      }

      // optional string remote_pubkey = 2;
      case 2: {
        message.remote_pubkey = readString(bb, readVarint32(bb));
        break;
      }

      // optional string channel_point = 3;
      case 3: {
        message.channel_point = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 chan_id = 4;
      case 4: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 capacity = 5;
      case 5: {
        message.capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 local_balance = 6;
      case 6: {
        message.local_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 remote_balance = 7;
      case 7: {
        message.remote_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 commit_fee = 8;
      case 8: {
        message.commit_fee = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 commit_weight = 9;
      case 9: {
        message.commit_weight = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_per_kw = 10;
      case 10: {
        message.fee_per_kw = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 unsettled_balance = 11;
      case 11: {
        message.unsettled_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 total_satoshis_sent = 12;
      case 12: {
        message.total_satoshis_sent = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 total_satoshis_received = 13;
      case 13: {
        message.total_satoshis_received = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint64 num_updates = 14;
      case 14: {
        message.num_updates = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // repeated HTLC pending_htlcs = 15;
      case 15: {
        let limit = pushTemporaryLength(bb);
        let values = message.pending_htlcs || (message.pending_htlcs = []);
        values.push(_decodeHTLC(bb));
        bb.limit = limit;
        break;
      }

      // optional uint32 csv_delay = 16;
      case 16: {
        message.csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional bool private = 17;
      case 17: {
        message.private = !!readByte(bb);
        break;
      }

      // optional bool initiator = 18;
      case 18: {
        message.initiator = !!readByte(bb);
        break;
      }

      // optional string chan_status_flags = 19;
      case 19: {
        message.chan_status_flags = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 local_chan_reserve_sat = 20;
      case 20: {
        message.local_chan_reserve_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 remote_chan_reserve_sat = 21;
      case 21: {
        message.remote_chan_reserve_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool static_remote_key = 22;
      case 22: {
        message.static_remote_key = !!readByte(bb);
        break;
      }

      // optional CommitmentType commitment_type = 26;
      case 26: {
        message.commitment_type = decodeCommitmentType[readVarint32(bb)];
        break;
      }

      // optional int64 lifetime = 23;
      case 23: {
        message.lifetime = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 uptime = 24;
      case 24: {
        message.uptime = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string close_address = 25;
      case 25: {
        message.close_address = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 push_amount_sat = 27;
      case 27: {
        message.push_amount_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 thaw_height = 28;
      case 28: {
        message.thaw_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional ChannelConstraints local_constraints = 29;
      case 29: {
        let limit = pushTemporaryLength(bb);
        message.local_constraints = _decodeChannelConstraints(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelConstraints remote_constraints = 30;
      case 30: {
        let limit = pushTemporaryLength(bb);
        message.remote_constraints = _decodeChannelConstraints(bb);
        bb.limit = limit;
        break;
      }

      // repeated uint64 alias_scids = 31;
      case 31: {
        let values = message.alias_scids || (message.alias_scids = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(readVarint64(bb, /* unsigned */ true));
          }
          bb.limit = outerLimit;
        } else {
          values.push(readVarint64(bb, /* unsigned */ true));
        }
        break;
      }

      // optional bool zero_conf = 32;
      case 32: {
        message.zero_conf = !!readByte(bb);
        break;
      }

      // optional uint64 zero_conf_confirmed_scid = 33;
      case 33: {
        message.zero_conf_confirmed_scid = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string peer_alias = 34;
      case 34: {
        message.peer_alias = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 peer_scid_alias = 35;
      case 35: {
        message.peer_scid_alias = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string memo = 36;
      case 36: {
        message.memo = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListChannelsRequest {
  active_only?: boolean;
  inactive_only?: boolean;
  public_only?: boolean;
  private_only?: boolean;
  peer?: Uint8Array;
  peer_alias_lookup?: boolean;
}

export function encodeListChannelsRequest(message: ListChannelsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListChannelsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListChannelsRequest(message: ListChannelsRequest, bb: ByteBuffer): void {
  // optional bool active_only = 1;
  let $active_only = message.active_only;
  if ($active_only !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $active_only ? 1 : 0);
  }

  // optional bool inactive_only = 2;
  let $inactive_only = message.inactive_only;
  if ($inactive_only !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $inactive_only ? 1 : 0);
  }

  // optional bool public_only = 3;
  let $public_only = message.public_only;
  if ($public_only !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $public_only ? 1 : 0);
  }

  // optional bool private_only = 4;
  let $private_only = message.private_only;
  if ($private_only !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $private_only ? 1 : 0);
  }

  // optional bytes peer = 5;
  let $peer = message.peer;
  if ($peer !== undefined) {
    writeVarint32(bb, 42);
    writeVarint32(bb, $peer.length), writeBytes(bb, $peer);
  }

  // optional bool peer_alias_lookup = 6;
  let $peer_alias_lookup = message.peer_alias_lookup;
  if ($peer_alias_lookup !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $peer_alias_lookup ? 1 : 0);
  }
}

export function decodeListChannelsRequest(binary: Uint8Array): ListChannelsRequest {
  return _decodeListChannelsRequest(wrapByteBuffer(binary));
}

function _decodeListChannelsRequest(bb: ByteBuffer): ListChannelsRequest {
  let message: ListChannelsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool active_only = 1;
      case 1: {
        message.active_only = !!readByte(bb);
        break;
      }

      // optional bool inactive_only = 2;
      case 2: {
        message.inactive_only = !!readByte(bb);
        break;
      }

      // optional bool public_only = 3;
      case 3: {
        message.public_only = !!readByte(bb);
        break;
      }

      // optional bool private_only = 4;
      case 4: {
        message.private_only = !!readByte(bb);
        break;
      }

      // optional bytes peer = 5;
      case 5: {
        message.peer = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool peer_alias_lookup = 6;
      case 6: {
        message.peer_alias_lookup = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListChannelsResponse {
  channels?: Channel[];
}

export function encodeListChannelsResponse(message: ListChannelsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListChannelsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListChannelsResponse(message: ListChannelsResponse, bb: ByteBuffer): void {
  // repeated Channel channels = 11;
  let array$channels = message.channels;
  if (array$channels !== undefined) {
    for (let value of array$channels) {
      writeVarint32(bb, 90);
      let nested = popByteBuffer();
      _encodeChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeListChannelsResponse(binary: Uint8Array): ListChannelsResponse {
  return _decodeListChannelsResponse(wrapByteBuffer(binary));
}

function _decodeListChannelsResponse(bb: ByteBuffer): ListChannelsResponse {
  let message: ListChannelsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Channel channels = 11;
      case 11: {
        let limit = pushTemporaryLength(bb);
        let values = message.channels || (message.channels = []);
        values.push(_decodeChannel(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AliasMap {
  base_scid?: Long;
  aliases?: Long[];
}

export function encodeAliasMap(message: AliasMap): Uint8Array {
  let bb = popByteBuffer();
  _encodeAliasMap(message, bb);
  return toUint8Array(bb);
}

function _encodeAliasMap(message: AliasMap, bb: ByteBuffer): void {
  // optional uint64 base_scid = 1;
  let $base_scid = message.base_scid;
  if ($base_scid !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $base_scid);
  }

  // repeated uint64 aliases = 2;
  let array$aliases = message.aliases;
  if (array$aliases !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$aliases) {
      writeVarint64(packed, value);
    }
    writeVarint32(bb, 18);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }
}

export function decodeAliasMap(binary: Uint8Array): AliasMap {
  return _decodeAliasMap(wrapByteBuffer(binary));
}

function _decodeAliasMap(bb: ByteBuffer): AliasMap {
  let message: AliasMap = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 base_scid = 1;
      case 1: {
        message.base_scid = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // repeated uint64 aliases = 2;
      case 2: {
        let values = message.aliases || (message.aliases = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(readVarint64(bb, /* unsigned */ true));
          }
          bb.limit = outerLimit;
        } else {
          values.push(readVarint64(bb, /* unsigned */ true));
        }
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListAliasesRequest {
}

export function encodeListAliasesRequest(message: ListAliasesRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListAliasesRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListAliasesRequest(message: ListAliasesRequest, bb: ByteBuffer): void {
}

export function decodeListAliasesRequest(binary: Uint8Array): ListAliasesRequest {
  return _decodeListAliasesRequest(wrapByteBuffer(binary));
}

function _decodeListAliasesRequest(bb: ByteBuffer): ListAliasesRequest {
  let message: ListAliasesRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListAliasesResponse {
  alias_maps?: AliasMap[];
}

export function encodeListAliasesResponse(message: ListAliasesResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListAliasesResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListAliasesResponse(message: ListAliasesResponse, bb: ByteBuffer): void {
  // repeated AliasMap alias_maps = 1;
  let array$alias_maps = message.alias_maps;
  if (array$alias_maps !== undefined) {
    for (let value of array$alias_maps) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeAliasMap(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeListAliasesResponse(binary: Uint8Array): ListAliasesResponse {
  return _decodeListAliasesResponse(wrapByteBuffer(binary));
}

function _decodeListAliasesResponse(bb: ByteBuffer): ListAliasesResponse {
  let message: ListAliasesResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated AliasMap alias_maps = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.alias_maps || (message.alias_maps = []);
        values.push(_decodeAliasMap(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelCloseSummary {
  channel_point?: string;
  chan_id?: Long;
  chain_hash?: string;
  closing_tx_hash?: string;
  remote_pubkey?: string;
  capacity?: Long;
  close_height?: number;
  settled_balance?: Long;
  time_locked_balance?: Long;
  close_type?: ClosureType;
  open_initiator?: Initiator;
  close_initiator?: Initiator;
  resolutions?: Resolution[];
  alias_scids?: Long[];
  zero_conf_confirmed_scid?: Long;
}

export function encodeChannelCloseSummary(message: ChannelCloseSummary): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelCloseSummary(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelCloseSummary(message: ChannelCloseSummary, bb: ByteBuffer): void {
  // optional string channel_point = 1;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $channel_point);
  }

  // optional uint64 chan_id = 2;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $chan_id);
  }

  // optional string chain_hash = 3;
  let $chain_hash = message.chain_hash;
  if ($chain_hash !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $chain_hash);
  }

  // optional string closing_tx_hash = 4;
  let $closing_tx_hash = message.closing_tx_hash;
  if ($closing_tx_hash !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $closing_tx_hash);
  }

  // optional string remote_pubkey = 5;
  let $remote_pubkey = message.remote_pubkey;
  if ($remote_pubkey !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $remote_pubkey);
  }

  // optional int64 capacity = 6;
  let $capacity = message.capacity;
  if ($capacity !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $capacity);
  }

  // optional uint32 close_height = 7;
  let $close_height = message.close_height;
  if ($close_height !== undefined) {
    writeVarint32(bb, 56);
    writeVarint32(bb, $close_height);
  }

  // optional int64 settled_balance = 8;
  let $settled_balance = message.settled_balance;
  if ($settled_balance !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $settled_balance);
  }

  // optional int64 time_locked_balance = 9;
  let $time_locked_balance = message.time_locked_balance;
  if ($time_locked_balance !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $time_locked_balance);
  }

  // optional ClosureType close_type = 10;
  let $close_type = message.close_type;
  if ($close_type !== undefined) {
    writeVarint32(bb, 82);
    let nested = popByteBuffer();
    _encodeClosureType($close_type, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Initiator open_initiator = 11;
  let $open_initiator = message.open_initiator;
  if ($open_initiator !== undefined) {
    writeVarint32(bb, 88);
    writeVarint32(bb, encodeInitiator[$open_initiator]);
  }

  // optional Initiator close_initiator = 12;
  let $close_initiator = message.close_initiator;
  if ($close_initiator !== undefined) {
    writeVarint32(bb, 96);
    writeVarint32(bb, encodeInitiator[$close_initiator]);
  }

  // repeated Resolution resolutions = 13;
  let array$resolutions = message.resolutions;
  if (array$resolutions !== undefined) {
    for (let value of array$resolutions) {
      writeVarint32(bb, 106);
      let nested = popByteBuffer();
      _encodeResolution(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated uint64 alias_scids = 14;
  let array$alias_scids = message.alias_scids;
  if (array$alias_scids !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$alias_scids) {
      writeVarint64(packed, value);
    }
    writeVarint32(bb, 114);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }

  // optional uint64 zero_conf_confirmed_scid = 15;
  let $zero_conf_confirmed_scid = message.zero_conf_confirmed_scid;
  if ($zero_conf_confirmed_scid !== undefined) {
    writeVarint32(bb, 120);
    writeVarint64(bb, $zero_conf_confirmed_scid);
  }
}

export function decodeChannelCloseSummary(binary: Uint8Array): ChannelCloseSummary {
  return _decodeChannelCloseSummary(wrapByteBuffer(binary));
}

function _decodeChannelCloseSummary(bb: ByteBuffer): ChannelCloseSummary {
  let message: ChannelCloseSummary = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string channel_point = 1;
      case 1: {
        message.channel_point = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 chan_id = 2;
      case 2: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string chain_hash = 3;
      case 3: {
        message.chain_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional string closing_tx_hash = 4;
      case 4: {
        message.closing_tx_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional string remote_pubkey = 5;
      case 5: {
        message.remote_pubkey = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 capacity = 6;
      case 6: {
        message.capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint32 close_height = 7;
      case 7: {
        message.close_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 settled_balance = 8;
      case 8: {
        message.settled_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 time_locked_balance = 9;
      case 9: {
        message.time_locked_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional ClosureType close_type = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        message.close_type = _decodeClosureType(bb);
        bb.limit = limit;
        break;
      }

      // optional Initiator open_initiator = 11;
      case 11: {
        message.open_initiator = decodeInitiator[readVarint32(bb)];
        break;
      }

      // optional Initiator close_initiator = 12;
      case 12: {
        message.close_initiator = decodeInitiator[readVarint32(bb)];
        break;
      }

      // repeated Resolution resolutions = 13;
      case 13: {
        let limit = pushTemporaryLength(bb);
        let values = message.resolutions || (message.resolutions = []);
        values.push(_decodeResolution(bb));
        bb.limit = limit;
        break;
      }

      // repeated uint64 alias_scids = 14;
      case 14: {
        let values = message.alias_scids || (message.alias_scids = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(readVarint64(bb, /* unsigned */ true));
          }
          bb.limit = outerLimit;
        } else {
          values.push(readVarint64(bb, /* unsigned */ true));
        }
        break;
      }

      // optional uint64 zero_conf_confirmed_scid = 15;
      case 15: {
        message.zero_conf_confirmed_scid = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Resolution {
  resolution_type?: ResolutionType;
  outcome?: ResolutionOutcome;
  outpoint?: OutPoint;
  amount_sat?: Long;
  sweep_txid?: string;
}

export function encodeResolution(message: Resolution): Uint8Array {
  let bb = popByteBuffer();
  _encodeResolution(message, bb);
  return toUint8Array(bb);
}

function _encodeResolution(message: Resolution, bb: ByteBuffer): void {
  // optional ResolutionType resolution_type = 1;
  let $resolution_type = message.resolution_type;
  if ($resolution_type !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, encodeResolutionType[$resolution_type]);
  }

  // optional ResolutionOutcome outcome = 2;
  let $outcome = message.outcome;
  if ($outcome !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, encodeResolutionOutcome[$outcome]);
  }

  // optional OutPoint outpoint = 3;
  let $outpoint = message.outpoint;
  if ($outpoint !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeOutPoint($outpoint, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint64 amount_sat = 4;
  let $amount_sat = message.amount_sat;
  if ($amount_sat !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $amount_sat);
  }

  // optional string sweep_txid = 5;
  let $sweep_txid = message.sweep_txid;
  if ($sweep_txid !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $sweep_txid);
  }
}

export function decodeResolution(binary: Uint8Array): Resolution {
  return _decodeResolution(wrapByteBuffer(binary));
}

function _decodeResolution(bb: ByteBuffer): Resolution {
  let message: Resolution = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ResolutionType resolution_type = 1;
      case 1: {
        message.resolution_type = decodeResolutionType[readVarint32(bb)];
        break;
      }

      // optional ResolutionOutcome outcome = 2;
      case 2: {
        message.outcome = decodeResolutionOutcome[readVarint32(bb)];
        break;
      }

      // optional OutPoint outpoint = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.outpoint = _decodeOutPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional uint64 amount_sat = 4;
      case 4: {
        message.amount_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string sweep_txid = 5;
      case 5: {
        message.sweep_txid = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ClosedChannelsRequest {
  cooperative?: boolean;
  local_force?: boolean;
  remote_force?: boolean;
  breach?: boolean;
  funding_canceled?: boolean;
  abandoned?: boolean;
}

export function encodeClosedChannelsRequest(message: ClosedChannelsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeClosedChannelsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeClosedChannelsRequest(message: ClosedChannelsRequest, bb: ByteBuffer): void {
  // optional bool cooperative = 1;
  let $cooperative = message.cooperative;
  if ($cooperative !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $cooperative ? 1 : 0);
  }

  // optional bool local_force = 2;
  let $local_force = message.local_force;
  if ($local_force !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $local_force ? 1 : 0);
  }

  // optional bool remote_force = 3;
  let $remote_force = message.remote_force;
  if ($remote_force !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $remote_force ? 1 : 0);
  }

  // optional bool breach = 4;
  let $breach = message.breach;
  if ($breach !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $breach ? 1 : 0);
  }

  // optional bool funding_canceled = 5;
  let $funding_canceled = message.funding_canceled;
  if ($funding_canceled !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $funding_canceled ? 1 : 0);
  }

  // optional bool abandoned = 6;
  let $abandoned = message.abandoned;
  if ($abandoned !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $abandoned ? 1 : 0);
  }
}

export function decodeClosedChannelsRequest(binary: Uint8Array): ClosedChannelsRequest {
  return _decodeClosedChannelsRequest(wrapByteBuffer(binary));
}

function _decodeClosedChannelsRequest(bb: ByteBuffer): ClosedChannelsRequest {
  let message: ClosedChannelsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool cooperative = 1;
      case 1: {
        message.cooperative = !!readByte(bb);
        break;
      }

      // optional bool local_force = 2;
      case 2: {
        message.local_force = !!readByte(bb);
        break;
      }

      // optional bool remote_force = 3;
      case 3: {
        message.remote_force = !!readByte(bb);
        break;
      }

      // optional bool breach = 4;
      case 4: {
        message.breach = !!readByte(bb);
        break;
      }

      // optional bool funding_canceled = 5;
      case 5: {
        message.funding_canceled = !!readByte(bb);
        break;
      }

      // optional bool abandoned = 6;
      case 6: {
        message.abandoned = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ClosedChannelsResponse {
  channels?: ChannelCloseSummary[];
}

export function encodeClosedChannelsResponse(message: ClosedChannelsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeClosedChannelsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeClosedChannelsResponse(message: ClosedChannelsResponse, bb: ByteBuffer): void {
  // repeated ChannelCloseSummary channels = 1;
  let array$channels = message.channels;
  if (array$channels !== undefined) {
    for (let value of array$channels) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeChannelCloseSummary(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeClosedChannelsResponse(binary: Uint8Array): ClosedChannelsResponse {
  return _decodeClosedChannelsResponse(wrapByteBuffer(binary));
}

function _decodeClosedChannelsResponse(bb: ByteBuffer): ClosedChannelsResponse {
  let message: ClosedChannelsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated ChannelCloseSummary channels = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.channels || (message.channels = []);
        values.push(_decodeChannelCloseSummary(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Peer {
  pub_key?: string;
  address?: string;
  bytes_sent?: Long;
  bytes_recv?: Long;
  sat_sent?: Long;
  sat_recv?: Long;
  inbound?: boolean;
  ping_time?: Long;
  sync_type?: SyncType;
  features?: { [key: number]: Feature };
  errors?: TimestampedError[];
  flap_count?: number;
  last_flap_ns?: Long;
  last_ping_payload?: Uint8Array;
}

export function encodePeer(message: Peer): Uint8Array {
  let bb = popByteBuffer();
  _encodePeer(message, bb);
  return toUint8Array(bb);
}

function _encodePeer(message: Peer, bb: ByteBuffer): void {
  // optional string pub_key = 1;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pub_key);
  }

  // optional string address = 3;
  let $address = message.address;
  if ($address !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $address);
  }

  // optional uint64 bytes_sent = 4;
  let $bytes_sent = message.bytes_sent;
  if ($bytes_sent !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $bytes_sent);
  }

  // optional uint64 bytes_recv = 5;
  let $bytes_recv = message.bytes_recv;
  if ($bytes_recv !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $bytes_recv);
  }

  // optional int64 sat_sent = 6;
  let $sat_sent = message.sat_sent;
  if ($sat_sent !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $sat_sent);
  }

  // optional int64 sat_recv = 7;
  let $sat_recv = message.sat_recv;
  if ($sat_recv !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $sat_recv);
  }

  // optional bool inbound = 8;
  let $inbound = message.inbound;
  if ($inbound !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $inbound ? 1 : 0);
  }

  // optional int64 ping_time = 9;
  let $ping_time = message.ping_time;
  if ($ping_time !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $ping_time);
  }

  // optional SyncType sync_type = 10;
  let $sync_type = message.sync_type;
  if ($sync_type !== undefined) {
    writeVarint32(bb, 82);
    let nested = popByteBuffer();
    _encodeSyncType($sync_type, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional map<uint32, Feature> features = 11;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 90);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated TimestampedError errors = 12;
  let array$errors = message.errors;
  if (array$errors !== undefined) {
    for (let value of array$errors) {
      writeVarint32(bb, 98);
      let nested = popByteBuffer();
      _encodeTimestampedError(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional int32 flap_count = 13;
  let $flap_count = message.flap_count;
  if ($flap_count !== undefined) {
    writeVarint32(bb, 104);
    writeVarint64(bb, intToLong($flap_count));
  }

  // optional int64 last_flap_ns = 14;
  let $last_flap_ns = message.last_flap_ns;
  if ($last_flap_ns !== undefined) {
    writeVarint32(bb, 112);
    writeVarint64(bb, $last_flap_ns);
  }

  // optional bytes last_ping_payload = 15;
  let $last_ping_payload = message.last_ping_payload;
  if ($last_ping_payload !== undefined) {
    writeVarint32(bb, 122);
    writeVarint32(bb, $last_ping_payload.length), writeBytes(bb, $last_ping_payload);
  }
}

export function decodePeer(binary: Uint8Array): Peer {
  return _decodePeer(wrapByteBuffer(binary));
}

function _decodePeer(bb: ByteBuffer): Peer {
  let message: Peer = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pub_key = 1;
      case 1: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional string address = 3;
      case 3: {
        message.address = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 bytes_sent = 4;
      case 4: {
        message.bytes_sent = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 bytes_recv = 5;
      case 5: {
        message.bytes_recv = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 sat_sent = 6;
      case 6: {
        message.sat_sent = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 sat_recv = 7;
      case 7: {
        message.sat_recv = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool inbound = 8;
      case 8: {
        message.inbound = !!readByte(bb);
        break;
      }

      // optional int64 ping_time = 9;
      case 9: {
        message.ping_time = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional SyncType sync_type = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        message.sync_type = _decodeSyncType(bb);
        bb.limit = limit;
        break;
      }

      // optional map<uint32, Feature> features = 11;
      case 11: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // repeated TimestampedError errors = 12;
      case 12: {
        let limit = pushTemporaryLength(bb);
        let values = message.errors || (message.errors = []);
        values.push(_decodeTimestampedError(bb));
        bb.limit = limit;
        break;
      }

      // optional int32 flap_count = 13;
      case 13: {
        message.flap_count = readVarint32(bb);
        break;
      }

      // optional int64 last_flap_ns = 14;
      case 14: {
        message.last_flap_ns = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bytes last_ping_payload = 15;
      case 15: {
        message.last_ping_payload = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface TimestampedError {
  timestamp?: Long;
  error?: string;
}

export function encodeTimestampedError(message: TimestampedError): Uint8Array {
  let bb = popByteBuffer();
  _encodeTimestampedError(message, bb);
  return toUint8Array(bb);
}

function _encodeTimestampedError(message: TimestampedError, bb: ByteBuffer): void {
  // optional uint64 timestamp = 1;
  let $timestamp = message.timestamp;
  if ($timestamp !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $timestamp);
  }

  // optional string error = 2;
  let $error = message.error;
  if ($error !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $error);
  }
}

export function decodeTimestampedError(binary: Uint8Array): TimestampedError {
  return _decodeTimestampedError(wrapByteBuffer(binary));
}

function _decodeTimestampedError(bb: ByteBuffer): TimestampedError {
  let message: TimestampedError = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 timestamp = 1;
      case 1: {
        message.timestamp = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string error = 2;
      case 2: {
        message.error = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPeersRequest {
  latest_error?: boolean;
}

export function encodeListPeersRequest(message: ListPeersRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPeersRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListPeersRequest(message: ListPeersRequest, bb: ByteBuffer): void {
  // optional bool latest_error = 1;
  let $latest_error = message.latest_error;
  if ($latest_error !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $latest_error ? 1 : 0);
  }
}

export function decodeListPeersRequest(binary: Uint8Array): ListPeersRequest {
  return _decodeListPeersRequest(wrapByteBuffer(binary));
}

function _decodeListPeersRequest(bb: ByteBuffer): ListPeersRequest {
  let message: ListPeersRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool latest_error = 1;
      case 1: {
        message.latest_error = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPeersResponse {
  peers?: Peer[];
}

export function encodeListPeersResponse(message: ListPeersResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPeersResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListPeersResponse(message: ListPeersResponse, bb: ByteBuffer): void {
  // repeated Peer peers = 1;
  let array$peers = message.peers;
  if (array$peers !== undefined) {
    for (let value of array$peers) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodePeer(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeListPeersResponse(binary: Uint8Array): ListPeersResponse {
  return _decodeListPeersResponse(wrapByteBuffer(binary));
}

function _decodeListPeersResponse(bb: ByteBuffer): ListPeersResponse {
  let message: ListPeersResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Peer peers = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.peers || (message.peers = []);
        values.push(_decodePeer(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PeerEventSubscription {
}

export function encodePeerEventSubscription(message: PeerEventSubscription): Uint8Array {
  let bb = popByteBuffer();
  _encodePeerEventSubscription(message, bb);
  return toUint8Array(bb);
}

function _encodePeerEventSubscription(message: PeerEventSubscription, bb: ByteBuffer): void {
}

export function decodePeerEventSubscription(binary: Uint8Array): PeerEventSubscription {
  return _decodePeerEventSubscription(wrapByteBuffer(binary));
}

function _decodePeerEventSubscription(bb: ByteBuffer): PeerEventSubscription {
  let message: PeerEventSubscription = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PeerEvent {
  pub_key?: string;
  type?: EventType;
}

export function encodePeerEvent(message: PeerEvent): Uint8Array {
  let bb = popByteBuffer();
  _encodePeerEvent(message, bb);
  return toUint8Array(bb);
}

function _encodePeerEvent(message: PeerEvent, bb: ByteBuffer): void {
  // optional string pub_key = 1;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pub_key);
  }

  // optional EventType type = 2;
  let $type = message.type;
  if ($type !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeEventType($type, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodePeerEvent(binary: Uint8Array): PeerEvent {
  return _decodePeerEvent(wrapByteBuffer(binary));
}

function _decodePeerEvent(bb: ByteBuffer): PeerEvent {
  let message: PeerEvent = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pub_key = 1;
      case 1: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional EventType type = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.type = _decodeEventType(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetInfoRequest {
}

export function encodeGetInfoRequest(message: GetInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeGetInfoRequest(message: GetInfoRequest, bb: ByteBuffer): void {
}

export function decodeGetInfoRequest(binary: Uint8Array): GetInfoRequest {
  return _decodeGetInfoRequest(wrapByteBuffer(binary));
}

function _decodeGetInfoRequest(bb: ByteBuffer): GetInfoRequest {
  let message: GetInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetInfoResponse {
  version?: string;
  commit_hash?: string;
  identity_pubkey?: string;
  alias?: string;
  color?: string;
  num_pending_channels?: number;
  num_active_channels?: number;
  num_inactive_channels?: number;
  num_peers?: number;
  block_height?: number;
  block_hash?: string;
  best_header_timestamp?: Long;
  synced_to_chain?: boolean;
  synced_to_graph?: boolean;
  testnet?: boolean;
  11?: reserved;
  chains?: Chain[];
  uris?: string[];
  features?: { [key: number]: Feature };
  require_htlc_interceptor?: boolean;
  store_final_htlc_resolutions?: boolean;
}

export function encodeGetInfoResponse(message: GetInfoResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetInfoResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeGetInfoResponse(message: GetInfoResponse, bb: ByteBuffer): void {
  // optional string version = 14;
  let $version = message.version;
  if ($version !== undefined) {
    writeVarint32(bb, 114);
    writeString(bb, $version);
  }

  // optional string commit_hash = 20;
  let $commit_hash = message.commit_hash;
  if ($commit_hash !== undefined) {
    writeVarint32(bb, 162);
    writeString(bb, $commit_hash);
  }

  // optional string identity_pubkey = 1;
  let $identity_pubkey = message.identity_pubkey;
  if ($identity_pubkey !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $identity_pubkey);
  }

  // optional string alias = 2;
  let $alias = message.alias;
  if ($alias !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $alias);
  }

  // optional string color = 17;
  let $color = message.color;
  if ($color !== undefined) {
    writeVarint32(bb, 138);
    writeString(bb, $color);
  }

  // optional uint32 num_pending_channels = 3;
  let $num_pending_channels = message.num_pending_channels;
  if ($num_pending_channels !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $num_pending_channels);
  }

  // optional uint32 num_active_channels = 4;
  let $num_active_channels = message.num_active_channels;
  if ($num_active_channels !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $num_active_channels);
  }

  // optional uint32 num_inactive_channels = 15;
  let $num_inactive_channels = message.num_inactive_channels;
  if ($num_inactive_channels !== undefined) {
    writeVarint32(bb, 120);
    writeVarint32(bb, $num_inactive_channels);
  }

  // optional uint32 num_peers = 5;
  let $num_peers = message.num_peers;
  if ($num_peers !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $num_peers);
  }

  // optional uint32 block_height = 6;
  let $block_height = message.block_height;
  if ($block_height !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $block_height);
  }

  // optional string block_hash = 8;
  let $block_hash = message.block_hash;
  if ($block_hash !== undefined) {
    writeVarint32(bb, 66);
    writeString(bb, $block_hash);
  }

  // optional int64 best_header_timestamp = 13;
  let $best_header_timestamp = message.best_header_timestamp;
  if ($best_header_timestamp !== undefined) {
    writeVarint32(bb, 104);
    writeVarint64(bb, $best_header_timestamp);
  }

  // optional bool synced_to_chain = 9;
  let $synced_to_chain = message.synced_to_chain;
  if ($synced_to_chain !== undefined) {
    writeVarint32(bb, 72);
    writeByte(bb, $synced_to_chain ? 1 : 0);
  }

  // optional bool synced_to_graph = 18;
  let $synced_to_graph = message.synced_to_graph;
  if ($synced_to_graph !== undefined) {
    writeVarint32(bb, 144);
    writeByte(bb, $synced_to_graph ? 1 : 0);
  }

  // optional bool testnet = 10;
  let $testnet = message.testnet;
  if ($testnet !== undefined) {
    writeVarint32(bb, 80);
    writeByte(bb, $testnet ? 1 : 0);
  }

  // optional reserved 11 = 0;
  let $11 = message.11;
  if ($11 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($11, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // repeated Chain chains = 16;
  let array$chains = message.chains;
  if (array$chains !== undefined) {
    for (let value of array$chains) {
      writeVarint32(bb, 130);
      let nested = popByteBuffer();
      _encodeChain(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated string uris = 12;
  let array$uris = message.uris;
  if (array$uris !== undefined) {
    for (let value of array$uris) {
      writeVarint32(bb, 98);
      writeString(bb, value);
    }
  }

  // optional map<uint32, Feature> features = 19;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 154);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bool require_htlc_interceptor = 21;
  let $require_htlc_interceptor = message.require_htlc_interceptor;
  if ($require_htlc_interceptor !== undefined) {
    writeVarint32(bb, 168);
    writeByte(bb, $require_htlc_interceptor ? 1 : 0);
  }

  // optional bool store_final_htlc_resolutions = 22;
  let $store_final_htlc_resolutions = message.store_final_htlc_resolutions;
  if ($store_final_htlc_resolutions !== undefined) {
    writeVarint32(bb, 176);
    writeByte(bb, $store_final_htlc_resolutions ? 1 : 0);
  }
}

export function decodeGetInfoResponse(binary: Uint8Array): GetInfoResponse {
  return _decodeGetInfoResponse(wrapByteBuffer(binary));
}

function _decodeGetInfoResponse(bb: ByteBuffer): GetInfoResponse {
  let message: GetInfoResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string version = 14;
      case 14: {
        message.version = readString(bb, readVarint32(bb));
        break;
      }

      // optional string commit_hash = 20;
      case 20: {
        message.commit_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional string identity_pubkey = 1;
      case 1: {
        message.identity_pubkey = readString(bb, readVarint32(bb));
        break;
      }

      // optional string alias = 2;
      case 2: {
        message.alias = readString(bb, readVarint32(bb));
        break;
      }

      // optional string color = 17;
      case 17: {
        message.color = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 num_pending_channels = 3;
      case 3: {
        message.num_pending_channels = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_active_channels = 4;
      case 4: {
        message.num_active_channels = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_inactive_channels = 15;
      case 15: {
        message.num_inactive_channels = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_peers = 5;
      case 5: {
        message.num_peers = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 block_height = 6;
      case 6: {
        message.block_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional string block_hash = 8;
      case 8: {
        message.block_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 best_header_timestamp = 13;
      case 13: {
        message.best_header_timestamp = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool synced_to_chain = 9;
      case 9: {
        message.synced_to_chain = !!readByte(bb);
        break;
      }

      // optional bool synced_to_graph = 18;
      case 18: {
        message.synced_to_graph = !!readByte(bb);
        break;
      }

      // optional bool testnet = 10;
      case 10: {
        message.testnet = !!readByte(bb);
        break;
      }

      // optional reserved 11 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.11 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // repeated Chain chains = 16;
      case 16: {
        let limit = pushTemporaryLength(bb);
        let values = message.chains || (message.chains = []);
        values.push(_decodeChain(bb));
        bb.limit = limit;
        break;
      }

      // repeated string uris = 12;
      case 12: {
        let values = message.uris || (message.uris = []);
        values.push(readString(bb, readVarint32(bb)));
        break;
      }

      // optional map<uint32, Feature> features = 19;
      case 19: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional bool require_htlc_interceptor = 21;
      case 21: {
        message.require_htlc_interceptor = !!readByte(bb);
        break;
      }

      // optional bool store_final_htlc_resolutions = 22;
      case 22: {
        message.store_final_htlc_resolutions = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetDebugInfoRequest {
}

export function encodeGetDebugInfoRequest(message: GetDebugInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetDebugInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeGetDebugInfoRequest(message: GetDebugInfoRequest, bb: ByteBuffer): void {
}

export function decodeGetDebugInfoRequest(binary: Uint8Array): GetDebugInfoRequest {
  return _decodeGetDebugInfoRequest(wrapByteBuffer(binary));
}

function _decodeGetDebugInfoRequest(bb: ByteBuffer): GetDebugInfoRequest {
  let message: GetDebugInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetDebugInfoResponse {
  config?: { [key: string]: string };
  log?: string[];
}

export function encodeGetDebugInfoResponse(message: GetDebugInfoResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetDebugInfoResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeGetDebugInfoResponse(message: GetDebugInfoResponse, bb: ByteBuffer): void {
  // optional map<string, string> config = 1;
  let map$config = message.config;
  if (map$config !== undefined) {
    for (let key in map$config) {
      let nested = popByteBuffer();
      let value = map$config[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 18);
      writeString(nested, value);
      writeVarint32(bb, 10);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated string log = 2;
  let array$log = message.log;
  if (array$log !== undefined) {
    for (let value of array$log) {
      writeVarint32(bb, 18);
      writeString(bb, value);
    }
  }
}

export function decodeGetDebugInfoResponse(binary: Uint8Array): GetDebugInfoResponse {
  return _decodeGetDebugInfoResponse(wrapByteBuffer(binary));
}

function _decodeGetDebugInfoResponse(bb: ByteBuffer): GetDebugInfoResponse {
  let message: GetDebugInfoResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional map<string, string> config = 1;
      case 1: {
        let values = message.config || (message.config = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: string | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              value = readString(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: config");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // repeated string log = 2;
      case 2: {
        let values = message.log || (message.log = []);
        values.push(readString(bb, readVarint32(bb)));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetRecoveryInfoRequest {
}

export function encodeGetRecoveryInfoRequest(message: GetRecoveryInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetRecoveryInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeGetRecoveryInfoRequest(message: GetRecoveryInfoRequest, bb: ByteBuffer): void {
}

export function decodeGetRecoveryInfoRequest(binary: Uint8Array): GetRecoveryInfoRequest {
  return _decodeGetRecoveryInfoRequest(wrapByteBuffer(binary));
}

function _decodeGetRecoveryInfoRequest(bb: ByteBuffer): GetRecoveryInfoRequest {
  let message: GetRecoveryInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GetRecoveryInfoResponse {
  recovery_mode?: boolean;
  recovery_finished?: boolean;
  progress?: number;
}

export function encodeGetRecoveryInfoResponse(message: GetRecoveryInfoResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeGetRecoveryInfoResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeGetRecoveryInfoResponse(message: GetRecoveryInfoResponse, bb: ByteBuffer): void {
  // optional bool recovery_mode = 1;
  let $recovery_mode = message.recovery_mode;
  if ($recovery_mode !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $recovery_mode ? 1 : 0);
  }

  // optional bool recovery_finished = 2;
  let $recovery_finished = message.recovery_finished;
  if ($recovery_finished !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $recovery_finished ? 1 : 0);
  }

  // optional double progress = 3;
  let $progress = message.progress;
  if ($progress !== undefined) {
    writeVarint32(bb, 25);
    writeDouble(bb, $progress);
  }
}

export function decodeGetRecoveryInfoResponse(binary: Uint8Array): GetRecoveryInfoResponse {
  return _decodeGetRecoveryInfoResponse(wrapByteBuffer(binary));
}

function _decodeGetRecoveryInfoResponse(bb: ByteBuffer): GetRecoveryInfoResponse {
  let message: GetRecoveryInfoResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool recovery_mode = 1;
      case 1: {
        message.recovery_mode = !!readByte(bb);
        break;
      }

      // optional bool recovery_finished = 2;
      case 2: {
        message.recovery_finished = !!readByte(bb);
        break;
      }

      // optional double progress = 3;
      case 3: {
        message.progress = readDouble(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Chain {
  chain?: string;
  network?: string;
}

export function encodeChain(message: Chain): Uint8Array {
  let bb = popByteBuffer();
  _encodeChain(message, bb);
  return toUint8Array(bb);
}

function _encodeChain(message: Chain, bb: ByteBuffer): void {
  // optional string chain = 1;
  let $chain = message.chain;
  if ($chain !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $chain);
  }

  // optional string network = 2;
  let $network = message.network;
  if ($network !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $network);
  }
}

export function decodeChain(binary: Uint8Array): Chain {
  return _decodeChain(wrapByteBuffer(binary));
}

function _decodeChain(bb: ByteBuffer): Chain {
  let message: Chain = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string chain = 1;
      case 1: {
        message.chain = readString(bb, readVarint32(bb));
        break;
      }

      // optional string network = 2;
      case 2: {
        message.network = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ConfirmationUpdate {
  block_sha?: Uint8Array;
  block_height?: number;
  num_confs_left?: number;
}

export function encodeConfirmationUpdate(message: ConfirmationUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeConfirmationUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeConfirmationUpdate(message: ConfirmationUpdate, bb: ByteBuffer): void {
  // optional bytes block_sha = 1;
  let $block_sha = message.block_sha;
  if ($block_sha !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $block_sha.length), writeBytes(bb, $block_sha);
  }

  // optional int32 block_height = 2;
  let $block_height = message.block_height;
  if ($block_height !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($block_height));
  }

  // optional uint32 num_confs_left = 3;
  let $num_confs_left = message.num_confs_left;
  if ($num_confs_left !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $num_confs_left);
  }
}

export function decodeConfirmationUpdate(binary: Uint8Array): ConfirmationUpdate {
  return _decodeConfirmationUpdate(wrapByteBuffer(binary));
}

function _decodeConfirmationUpdate(bb: ByteBuffer): ConfirmationUpdate {
  let message: ConfirmationUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes block_sha = 1;
      case 1: {
        message.block_sha = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int32 block_height = 2;
      case 2: {
        message.block_height = readVarint32(bb);
        break;
      }

      // optional uint32 num_confs_left = 3;
      case 3: {
        message.num_confs_left = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelOpenUpdate {
  channel_point?: ChannelPoint;
}

export function encodeChannelOpenUpdate(message: ChannelOpenUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelOpenUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelOpenUpdate(message: ChannelOpenUpdate, bb: ByteBuffer): void {
  // optional ChannelPoint channel_point = 1;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelPoint($channel_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeChannelOpenUpdate(binary: Uint8Array): ChannelOpenUpdate {
  return _decodeChannelOpenUpdate(wrapByteBuffer(binary));
}

function _decodeChannelOpenUpdate(bb: ByteBuffer): ChannelOpenUpdate {
  let message: ChannelOpenUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelPoint channel_point = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.channel_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelCloseUpdate {
  closing_txid?: Uint8Array;
  success?: boolean;
}

export function encodeChannelCloseUpdate(message: ChannelCloseUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelCloseUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelCloseUpdate(message: ChannelCloseUpdate, bb: ByteBuffer): void {
  // optional bytes closing_txid = 1;
  let $closing_txid = message.closing_txid;
  if ($closing_txid !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $closing_txid.length), writeBytes(bb, $closing_txid);
  }

  // optional bool success = 2;
  let $success = message.success;
  if ($success !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $success ? 1 : 0);
  }
}

export function decodeChannelCloseUpdate(binary: Uint8Array): ChannelCloseUpdate {
  return _decodeChannelCloseUpdate(wrapByteBuffer(binary));
}

function _decodeChannelCloseUpdate(bb: ByteBuffer): ChannelCloseUpdate {
  let message: ChannelCloseUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes closing_txid = 1;
      case 1: {
        message.closing_txid = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool success = 2;
      case 2: {
        message.success = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface CloseChannelRequest {
  channel_point?: ChannelPoint;
  force?: boolean;
  target_conf?: number;
  sat_per_byte?: Long;
  delivery_address?: string;
  sat_per_vbyte?: Long;
  max_fee_per_vbyte?: Long;
  no_wait?: boolean;
}

export function encodeCloseChannelRequest(message: CloseChannelRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeCloseChannelRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeCloseChannelRequest(message: CloseChannelRequest, bb: ByteBuffer): void {
  // optional ChannelPoint channel_point = 1;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelPoint($channel_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bool force = 2;
  let $force = message.force;
  if ($force !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $force ? 1 : 0);
  }

  // optional int32 target_conf = 3;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional int64 sat_per_byte = 4;
  let $sat_per_byte = message.sat_per_byte;
  if ($sat_per_byte !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $sat_per_byte);
  }

  // optional string delivery_address = 5;
  let $delivery_address = message.delivery_address;
  if ($delivery_address !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $delivery_address);
  }

  // optional uint64 sat_per_vbyte = 6;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $sat_per_vbyte);
  }

  // optional uint64 max_fee_per_vbyte = 7;
  let $max_fee_per_vbyte = message.max_fee_per_vbyte;
  if ($max_fee_per_vbyte !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $max_fee_per_vbyte);
  }

  // optional bool no_wait = 8;
  let $no_wait = message.no_wait;
  if ($no_wait !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $no_wait ? 1 : 0);
  }
}

export function decodeCloseChannelRequest(binary: Uint8Array): CloseChannelRequest {
  return _decodeCloseChannelRequest(wrapByteBuffer(binary));
}

function _decodeCloseChannelRequest(bb: ByteBuffer): CloseChannelRequest {
  let message: CloseChannelRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelPoint channel_point = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.channel_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional bool force = 2;
      case 2: {
        message.force = !!readByte(bb);
        break;
      }

      // optional int32 target_conf = 3;
      case 3: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional int64 sat_per_byte = 4;
      case 4: {
        message.sat_per_byte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string delivery_address = 5;
      case 5: {
        message.delivery_address = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 sat_per_vbyte = 6;
      case 6: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 max_fee_per_vbyte = 7;
      case 7: {
        message.max_fee_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool no_wait = 8;
      case 8: {
        message.no_wait = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface CloseStatusUpdate {
  close_pending?: PendingUpdate;
  chan_close?: ChannelCloseUpdate;
  close_instant?: InstantUpdate;
}

export function encodeCloseStatusUpdate(message: CloseStatusUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeCloseStatusUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeCloseStatusUpdate(message: CloseStatusUpdate, bb: ByteBuffer): void {
  // optional PendingUpdate close_pending = 1;
  let $close_pending = message.close_pending;
  if ($close_pending !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodePendingUpdate($close_pending, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelCloseUpdate chan_close = 3;
  let $chan_close = message.chan_close;
  if ($chan_close !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeChannelCloseUpdate($chan_close, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional InstantUpdate close_instant = 4;
  let $close_instant = message.close_instant;
  if ($close_instant !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeInstantUpdate($close_instant, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeCloseStatusUpdate(binary: Uint8Array): CloseStatusUpdate {
  return _decodeCloseStatusUpdate(wrapByteBuffer(binary));
}

function _decodeCloseStatusUpdate(bb: ByteBuffer): CloseStatusUpdate {
  let message: CloseStatusUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional PendingUpdate close_pending = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.close_pending = _decodePendingUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelCloseUpdate chan_close = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.chan_close = _decodeChannelCloseUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional InstantUpdate close_instant = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.close_instant = _decodeInstantUpdate(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PendingUpdate {
  txid?: Uint8Array;
  output_index?: number;
}

export function encodePendingUpdate(message: PendingUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodePendingUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodePendingUpdate(message: PendingUpdate, bb: ByteBuffer): void {
  // optional bytes txid = 1;
  let $txid = message.txid;
  if ($txid !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $txid.length), writeBytes(bb, $txid);
  }

  // optional uint32 output_index = 2;
  let $output_index = message.output_index;
  if ($output_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, $output_index);
  }
}

export function decodePendingUpdate(binary: Uint8Array): PendingUpdate {
  return _decodePendingUpdate(wrapByteBuffer(binary));
}

function _decodePendingUpdate(bb: ByteBuffer): PendingUpdate {
  let message: PendingUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes txid = 1;
      case 1: {
        message.txid = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 output_index = 2;
      case 2: {
        message.output_index = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface InstantUpdate {
}

export function encodeInstantUpdate(message: InstantUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeInstantUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeInstantUpdate(message: InstantUpdate, bb: ByteBuffer): void {
}

export function decodeInstantUpdate(binary: Uint8Array): InstantUpdate {
  return _decodeInstantUpdate(wrapByteBuffer(binary));
}

function _decodeInstantUpdate(bb: ByteBuffer): InstantUpdate {
  let message: InstantUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ReadyForPsbtFunding {
  funding_address?: string;
  funding_amount?: Long;
  psbt?: Uint8Array;
}

export function encodeReadyForPsbtFunding(message: ReadyForPsbtFunding): Uint8Array {
  let bb = popByteBuffer();
  _encodeReadyForPsbtFunding(message, bb);
  return toUint8Array(bb);
}

function _encodeReadyForPsbtFunding(message: ReadyForPsbtFunding, bb: ByteBuffer): void {
  // optional string funding_address = 1;
  let $funding_address = message.funding_address;
  if ($funding_address !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $funding_address);
  }

  // optional int64 funding_amount = 2;
  let $funding_amount = message.funding_amount;
  if ($funding_amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $funding_amount);
  }

  // optional bytes psbt = 3;
  let $psbt = message.psbt;
  if ($psbt !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $psbt.length), writeBytes(bb, $psbt);
  }
}

export function decodeReadyForPsbtFunding(binary: Uint8Array): ReadyForPsbtFunding {
  return _decodeReadyForPsbtFunding(wrapByteBuffer(binary));
}

function _decodeReadyForPsbtFunding(bb: ByteBuffer): ReadyForPsbtFunding {
  let message: ReadyForPsbtFunding = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string funding_address = 1;
      case 1: {
        message.funding_address = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 funding_amount = 2;
      case 2: {
        message.funding_amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bytes psbt = 3;
      case 3: {
        message.psbt = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BatchOpenChannelRequest {
  channels?: BatchOpenChannel[];
  target_conf?: number;
  sat_per_vbyte?: Long;
  min_confs?: number;
  spend_unconfirmed?: boolean;
  label?: string;
}

export function encodeBatchOpenChannelRequest(message: BatchOpenChannelRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeBatchOpenChannelRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeBatchOpenChannelRequest(message: BatchOpenChannelRequest, bb: ByteBuffer): void {
  // repeated BatchOpenChannel channels = 1;
  let array$channels = message.channels;
  if (array$channels !== undefined) {
    for (let value of array$channels) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeBatchOpenChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional int32 target_conf = 2;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional int64 sat_per_vbyte = 3;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $sat_per_vbyte);
  }

  // optional int32 min_confs = 4;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional bool spend_unconfirmed = 5;
  let $spend_unconfirmed = message.spend_unconfirmed;
  if ($spend_unconfirmed !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $spend_unconfirmed ? 1 : 0);
  }

  // optional string label = 6;
  let $label = message.label;
  if ($label !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $label);
  }
}

export function decodeBatchOpenChannelRequest(binary: Uint8Array): BatchOpenChannelRequest {
  return _decodeBatchOpenChannelRequest(wrapByteBuffer(binary));
}

function _decodeBatchOpenChannelRequest(bb: ByteBuffer): BatchOpenChannelRequest {
  let message: BatchOpenChannelRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated BatchOpenChannel channels = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.channels || (message.channels = []);
        values.push(_decodeBatchOpenChannel(bb));
        bb.limit = limit;
        break;
      }

      // optional int32 target_conf = 2;
      case 2: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional int64 sat_per_vbyte = 3;
      case 3: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int32 min_confs = 4;
      case 4: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional bool spend_unconfirmed = 5;
      case 5: {
        message.spend_unconfirmed = !!readByte(bb);
        break;
      }

      // optional string label = 6;
      case 6: {
        message.label = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BatchOpenChannel {
  node_pubkey?: Uint8Array;
  local_funding_amount?: Long;
  push_sat?: Long;
  private?: boolean;
  min_htlc_msat?: Long;
  remote_csv_delay?: number;
  close_address?: string;
  pending_chan_id?: Uint8Array;
  commitment_type?: CommitmentType;
  remote_max_value_in_flight_msat?: Long;
  remote_max_htlcs?: number;
  max_local_csv?: number;
  zero_conf?: boolean;
  scid_alias?: boolean;
  base_fee?: Long;
  fee_rate?: Long;
  use_base_fee?: boolean;
  use_fee_rate?: boolean;
  remote_chan_reserve_sat?: Long;
  memo?: string;
}

export function encodeBatchOpenChannel(message: BatchOpenChannel): Uint8Array {
  let bb = popByteBuffer();
  _encodeBatchOpenChannel(message, bb);
  return toUint8Array(bb);
}

function _encodeBatchOpenChannel(message: BatchOpenChannel, bb: ByteBuffer): void {
  // optional bytes node_pubkey = 1;
  let $node_pubkey = message.node_pubkey;
  if ($node_pubkey !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $node_pubkey.length), writeBytes(bb, $node_pubkey);
  }

  // optional int64 local_funding_amount = 2;
  let $local_funding_amount = message.local_funding_amount;
  if ($local_funding_amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $local_funding_amount);
  }

  // optional int64 push_sat = 3;
  let $push_sat = message.push_sat;
  if ($push_sat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $push_sat);
  }

  // optional bool private = 4;
  let $private = message.private;
  if ($private !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $private ? 1 : 0);
  }

  // optional int64 min_htlc_msat = 5;
  let $min_htlc_msat = message.min_htlc_msat;
  if ($min_htlc_msat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $min_htlc_msat);
  }

  // optional uint32 remote_csv_delay = 6;
  let $remote_csv_delay = message.remote_csv_delay;
  if ($remote_csv_delay !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $remote_csv_delay);
  }

  // optional string close_address = 7;
  let $close_address = message.close_address;
  if ($close_address !== undefined) {
    writeVarint32(bb, 58);
    writeString(bb, $close_address);
  }

  // optional bytes pending_chan_id = 8;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 66);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional CommitmentType commitment_type = 9;
  let $commitment_type = message.commitment_type;
  if ($commitment_type !== undefined) {
    writeVarint32(bb, 72);
    writeVarint32(bb, encodeCommitmentType[$commitment_type]);
  }

  // optional uint64 remote_max_value_in_flight_msat = 10;
  let $remote_max_value_in_flight_msat = message.remote_max_value_in_flight_msat;
  if ($remote_max_value_in_flight_msat !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $remote_max_value_in_flight_msat);
  }

  // optional uint32 remote_max_htlcs = 11;
  let $remote_max_htlcs = message.remote_max_htlcs;
  if ($remote_max_htlcs !== undefined) {
    writeVarint32(bb, 88);
    writeVarint32(bb, $remote_max_htlcs);
  }

  // optional uint32 max_local_csv = 12;
  let $max_local_csv = message.max_local_csv;
  if ($max_local_csv !== undefined) {
    writeVarint32(bb, 96);
    writeVarint32(bb, $max_local_csv);
  }

  // optional bool zero_conf = 13;
  let $zero_conf = message.zero_conf;
  if ($zero_conf !== undefined) {
    writeVarint32(bb, 104);
    writeByte(bb, $zero_conf ? 1 : 0);
  }

  // optional bool scid_alias = 14;
  let $scid_alias = message.scid_alias;
  if ($scid_alias !== undefined) {
    writeVarint32(bb, 112);
    writeByte(bb, $scid_alias ? 1 : 0);
  }

  // optional uint64 base_fee = 15;
  let $base_fee = message.base_fee;
  if ($base_fee !== undefined) {
    writeVarint32(bb, 120);
    writeVarint64(bb, $base_fee);
  }

  // optional uint64 fee_rate = 16;
  let $fee_rate = message.fee_rate;
  if ($fee_rate !== undefined) {
    writeVarint32(bb, 128);
    writeVarint64(bb, $fee_rate);
  }

  // optional bool use_base_fee = 17;
  let $use_base_fee = message.use_base_fee;
  if ($use_base_fee !== undefined) {
    writeVarint32(bb, 136);
    writeByte(bb, $use_base_fee ? 1 : 0);
  }

  // optional bool use_fee_rate = 18;
  let $use_fee_rate = message.use_fee_rate;
  if ($use_fee_rate !== undefined) {
    writeVarint32(bb, 144);
    writeByte(bb, $use_fee_rate ? 1 : 0);
  }

  // optional uint64 remote_chan_reserve_sat = 19;
  let $remote_chan_reserve_sat = message.remote_chan_reserve_sat;
  if ($remote_chan_reserve_sat !== undefined) {
    writeVarint32(bb, 152);
    writeVarint64(bb, $remote_chan_reserve_sat);
  }

  // optional string memo = 20;
  let $memo = message.memo;
  if ($memo !== undefined) {
    writeVarint32(bb, 162);
    writeString(bb, $memo);
  }
}

export function decodeBatchOpenChannel(binary: Uint8Array): BatchOpenChannel {
  return _decodeBatchOpenChannel(wrapByteBuffer(binary));
}

function _decodeBatchOpenChannel(bb: ByteBuffer): BatchOpenChannel {
  let message: BatchOpenChannel = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes node_pubkey = 1;
      case 1: {
        message.node_pubkey = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int64 local_funding_amount = 2;
      case 2: {
        message.local_funding_amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 push_sat = 3;
      case 3: {
        message.push_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool private = 4;
      case 4: {
        message.private = !!readByte(bb);
        break;
      }

      // optional int64 min_htlc_msat = 5;
      case 5: {
        message.min_htlc_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint32 remote_csv_delay = 6;
      case 6: {
        message.remote_csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional string close_address = 7;
      case 7: {
        message.close_address = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes pending_chan_id = 8;
      case 8: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional CommitmentType commitment_type = 9;
      case 9: {
        message.commitment_type = decodeCommitmentType[readVarint32(bb)];
        break;
      }

      // optional uint64 remote_max_value_in_flight_msat = 10;
      case 10: {
        message.remote_max_value_in_flight_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 remote_max_htlcs = 11;
      case 11: {
        message.remote_max_htlcs = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 max_local_csv = 12;
      case 12: {
        message.max_local_csv = readVarint32(bb) >>> 0;
        break;
      }

      // optional bool zero_conf = 13;
      case 13: {
        message.zero_conf = !!readByte(bb);
        break;
      }

      // optional bool scid_alias = 14;
      case 14: {
        message.scid_alias = !!readByte(bb);
        break;
      }

      // optional uint64 base_fee = 15;
      case 15: {
        message.base_fee = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 fee_rate = 16;
      case 16: {
        message.fee_rate = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool use_base_fee = 17;
      case 17: {
        message.use_base_fee = !!readByte(bb);
        break;
      }

      // optional bool use_fee_rate = 18;
      case 18: {
        message.use_fee_rate = !!readByte(bb);
        break;
      }

      // optional uint64 remote_chan_reserve_sat = 19;
      case 19: {
        message.remote_chan_reserve_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string memo = 20;
      case 20: {
        message.memo = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BatchOpenChannelResponse {
  pending_channels?: PendingUpdate[];
}

export function encodeBatchOpenChannelResponse(message: BatchOpenChannelResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeBatchOpenChannelResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeBatchOpenChannelResponse(message: BatchOpenChannelResponse, bb: ByteBuffer): void {
  // repeated PendingUpdate pending_channels = 1;
  let array$pending_channels = message.pending_channels;
  if (array$pending_channels !== undefined) {
    for (let value of array$pending_channels) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodePendingUpdate(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeBatchOpenChannelResponse(binary: Uint8Array): BatchOpenChannelResponse {
  return _decodeBatchOpenChannelResponse(wrapByteBuffer(binary));
}

function _decodeBatchOpenChannelResponse(bb: ByteBuffer): BatchOpenChannelResponse {
  let message: BatchOpenChannelResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated PendingUpdate pending_channels = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.pending_channels || (message.pending_channels = []);
        values.push(_decodePendingUpdate(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface OpenChannelRequest {
  sat_per_vbyte?: Long;
  node_pubkey?: Uint8Array;
  node_pubkey_string?: string;
  local_funding_amount?: Long;
  push_sat?: Long;
  target_conf?: number;
  sat_per_byte?: Long;
  private?: boolean;
  min_htlc_msat?: Long;
  remote_csv_delay?: number;
  min_confs?: number;
  spend_unconfirmed?: boolean;
  close_address?: string;
  funding_shim?: FundingShim;
  remote_max_value_in_flight_msat?: Long;
  remote_max_htlcs?: number;
  max_local_csv?: number;
  commitment_type?: CommitmentType;
  zero_conf?: boolean;
  scid_alias?: boolean;
  base_fee?: Long;
  fee_rate?: Long;
  use_base_fee?: boolean;
  use_fee_rate?: boolean;
  remote_chan_reserve_sat?: Long;
  fund_max?: boolean;
  memo?: string;
  outpoints?: OutPoint[];
}

export function encodeOpenChannelRequest(message: OpenChannelRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeOpenChannelRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeOpenChannelRequest(message: OpenChannelRequest, bb: ByteBuffer): void {
  // optional uint64 sat_per_vbyte = 1;
  let $sat_per_vbyte = message.sat_per_vbyte;
  if ($sat_per_vbyte !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $sat_per_vbyte);
  }

  // optional bytes node_pubkey = 2;
  let $node_pubkey = message.node_pubkey;
  if ($node_pubkey !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $node_pubkey.length), writeBytes(bb, $node_pubkey);
  }

  // optional string node_pubkey_string = 3;
  let $node_pubkey_string = message.node_pubkey_string;
  if ($node_pubkey_string !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $node_pubkey_string);
  }

  // optional int64 local_funding_amount = 4;
  let $local_funding_amount = message.local_funding_amount;
  if ($local_funding_amount !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $local_funding_amount);
  }

  // optional int64 push_sat = 5;
  let $push_sat = message.push_sat;
  if ($push_sat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $push_sat);
  }

  // optional int32 target_conf = 6;
  let $target_conf = message.target_conf;
  if ($target_conf !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, intToLong($target_conf));
  }

  // optional int64 sat_per_byte = 7;
  let $sat_per_byte = message.sat_per_byte;
  if ($sat_per_byte !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $sat_per_byte);
  }

  // optional bool private = 8;
  let $private = message.private;
  if ($private !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $private ? 1 : 0);
  }

  // optional int64 min_htlc_msat = 9;
  let $min_htlc_msat = message.min_htlc_msat;
  if ($min_htlc_msat !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $min_htlc_msat);
  }

  // optional uint32 remote_csv_delay = 10;
  let $remote_csv_delay = message.remote_csv_delay;
  if ($remote_csv_delay !== undefined) {
    writeVarint32(bb, 80);
    writeVarint32(bb, $remote_csv_delay);
  }

  // optional int32 min_confs = 11;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, intToLong($min_confs));
  }

  // optional bool spend_unconfirmed = 12;
  let $spend_unconfirmed = message.spend_unconfirmed;
  if ($spend_unconfirmed !== undefined) {
    writeVarint32(bb, 96);
    writeByte(bb, $spend_unconfirmed ? 1 : 0);
  }

  // optional string close_address = 13;
  let $close_address = message.close_address;
  if ($close_address !== undefined) {
    writeVarint32(bb, 106);
    writeString(bb, $close_address);
  }

  // optional FundingShim funding_shim = 14;
  let $funding_shim = message.funding_shim;
  if ($funding_shim !== undefined) {
    writeVarint32(bb, 114);
    let nested = popByteBuffer();
    _encodeFundingShim($funding_shim, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint64 remote_max_value_in_flight_msat = 15;
  let $remote_max_value_in_flight_msat = message.remote_max_value_in_flight_msat;
  if ($remote_max_value_in_flight_msat !== undefined) {
    writeVarint32(bb, 120);
    writeVarint64(bb, $remote_max_value_in_flight_msat);
  }

  // optional uint32 remote_max_htlcs = 16;
  let $remote_max_htlcs = message.remote_max_htlcs;
  if ($remote_max_htlcs !== undefined) {
    writeVarint32(bb, 128);
    writeVarint32(bb, $remote_max_htlcs);
  }

  // optional uint32 max_local_csv = 17;
  let $max_local_csv = message.max_local_csv;
  if ($max_local_csv !== undefined) {
    writeVarint32(bb, 136);
    writeVarint32(bb, $max_local_csv);
  }

  // optional CommitmentType commitment_type = 18;
  let $commitment_type = message.commitment_type;
  if ($commitment_type !== undefined) {
    writeVarint32(bb, 144);
    writeVarint32(bb, encodeCommitmentType[$commitment_type]);
  }

  // optional bool zero_conf = 19;
  let $zero_conf = message.zero_conf;
  if ($zero_conf !== undefined) {
    writeVarint32(bb, 152);
    writeByte(bb, $zero_conf ? 1 : 0);
  }

  // optional bool scid_alias = 20;
  let $scid_alias = message.scid_alias;
  if ($scid_alias !== undefined) {
    writeVarint32(bb, 160);
    writeByte(bb, $scid_alias ? 1 : 0);
  }

  // optional uint64 base_fee = 21;
  let $base_fee = message.base_fee;
  if ($base_fee !== undefined) {
    writeVarint32(bb, 168);
    writeVarint64(bb, $base_fee);
  }

  // optional uint64 fee_rate = 22;
  let $fee_rate = message.fee_rate;
  if ($fee_rate !== undefined) {
    writeVarint32(bb, 176);
    writeVarint64(bb, $fee_rate);
  }

  // optional bool use_base_fee = 23;
  let $use_base_fee = message.use_base_fee;
  if ($use_base_fee !== undefined) {
    writeVarint32(bb, 184);
    writeByte(bb, $use_base_fee ? 1 : 0);
  }

  // optional bool use_fee_rate = 24;
  let $use_fee_rate = message.use_fee_rate;
  if ($use_fee_rate !== undefined) {
    writeVarint32(bb, 192);
    writeByte(bb, $use_fee_rate ? 1 : 0);
  }

  // optional uint64 remote_chan_reserve_sat = 25;
  let $remote_chan_reserve_sat = message.remote_chan_reserve_sat;
  if ($remote_chan_reserve_sat !== undefined) {
    writeVarint32(bb, 200);
    writeVarint64(bb, $remote_chan_reserve_sat);
  }

  // optional bool fund_max = 26;
  let $fund_max = message.fund_max;
  if ($fund_max !== undefined) {
    writeVarint32(bb, 208);
    writeByte(bb, $fund_max ? 1 : 0);
  }

  // optional string memo = 27;
  let $memo = message.memo;
  if ($memo !== undefined) {
    writeVarint32(bb, 218);
    writeString(bb, $memo);
  }

  // repeated OutPoint outpoints = 28;
  let array$outpoints = message.outpoints;
  if (array$outpoints !== undefined) {
    for (let value of array$outpoints) {
      writeVarint32(bb, 226);
      let nested = popByteBuffer();
      _encodeOutPoint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeOpenChannelRequest(binary: Uint8Array): OpenChannelRequest {
  return _decodeOpenChannelRequest(wrapByteBuffer(binary));
}

function _decodeOpenChannelRequest(bb: ByteBuffer): OpenChannelRequest {
  let message: OpenChannelRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 sat_per_vbyte = 1;
      case 1: {
        message.sat_per_vbyte = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes node_pubkey = 2;
      case 2: {
        message.node_pubkey = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string node_pubkey_string = 3;
      case 3: {
        message.node_pubkey_string = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 local_funding_amount = 4;
      case 4: {
        message.local_funding_amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 push_sat = 5;
      case 5: {
        message.push_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int32 target_conf = 6;
      case 6: {
        message.target_conf = readVarint32(bb);
        break;
      }

      // optional int64 sat_per_byte = 7;
      case 7: {
        message.sat_per_byte = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool private = 8;
      case 8: {
        message.private = !!readByte(bb);
        break;
      }

      // optional int64 min_htlc_msat = 9;
      case 9: {
        message.min_htlc_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint32 remote_csv_delay = 10;
      case 10: {
        message.remote_csv_delay = readVarint32(bb) >>> 0;
        break;
      }

      // optional int32 min_confs = 11;
      case 11: {
        message.min_confs = readVarint32(bb);
        break;
      }

      // optional bool spend_unconfirmed = 12;
      case 12: {
        message.spend_unconfirmed = !!readByte(bb);
        break;
      }

      // optional string close_address = 13;
      case 13: {
        message.close_address = readString(bb, readVarint32(bb));
        break;
      }

      // optional FundingShim funding_shim = 14;
      case 14: {
        let limit = pushTemporaryLength(bb);
        message.funding_shim = _decodeFundingShim(bb);
        bb.limit = limit;
        break;
      }

      // optional uint64 remote_max_value_in_flight_msat = 15;
      case 15: {
        message.remote_max_value_in_flight_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 remote_max_htlcs = 16;
      case 16: {
        message.remote_max_htlcs = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 max_local_csv = 17;
      case 17: {
        message.max_local_csv = readVarint32(bb) >>> 0;
        break;
      }

      // optional CommitmentType commitment_type = 18;
      case 18: {
        message.commitment_type = decodeCommitmentType[readVarint32(bb)];
        break;
      }

      // optional bool zero_conf = 19;
      case 19: {
        message.zero_conf = !!readByte(bb);
        break;
      }

      // optional bool scid_alias = 20;
      case 20: {
        message.scid_alias = !!readByte(bb);
        break;
      }

      // optional uint64 base_fee = 21;
      case 21: {
        message.base_fee = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 fee_rate = 22;
      case 22: {
        message.fee_rate = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool use_base_fee = 23;
      case 23: {
        message.use_base_fee = !!readByte(bb);
        break;
      }

      // optional bool use_fee_rate = 24;
      case 24: {
        message.use_fee_rate = !!readByte(bb);
        break;
      }

      // optional uint64 remote_chan_reserve_sat = 25;
      case 25: {
        message.remote_chan_reserve_sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool fund_max = 26;
      case 26: {
        message.fund_max = !!readByte(bb);
        break;
      }

      // optional string memo = 27;
      case 27: {
        message.memo = readString(bb, readVarint32(bb));
        break;
      }

      // repeated OutPoint outpoints = 28;
      case 28: {
        let limit = pushTemporaryLength(bb);
        let values = message.outpoints || (message.outpoints = []);
        values.push(_decodeOutPoint(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface OpenStatusUpdate {
  chan_pending?: PendingUpdate;
  chan_open?: ChannelOpenUpdate;
  psbt_fund?: ReadyForPsbtFunding;
  pending_chan_id?: Uint8Array;
}

export function encodeOpenStatusUpdate(message: OpenStatusUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeOpenStatusUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeOpenStatusUpdate(message: OpenStatusUpdate, bb: ByteBuffer): void {
  // optional PendingUpdate chan_pending = 1;
  let $chan_pending = message.chan_pending;
  if ($chan_pending !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodePendingUpdate($chan_pending, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelOpenUpdate chan_open = 3;
  let $chan_open = message.chan_open;
  if ($chan_open !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeChannelOpenUpdate($chan_open, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ReadyForPsbtFunding psbt_fund = 5;
  let $psbt_fund = message.psbt_fund;
  if ($psbt_fund !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeReadyForPsbtFunding($psbt_fund, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes pending_chan_id = 4;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }
}

export function decodeOpenStatusUpdate(binary: Uint8Array): OpenStatusUpdate {
  return _decodeOpenStatusUpdate(wrapByteBuffer(binary));
}

function _decodeOpenStatusUpdate(bb: ByteBuffer): OpenStatusUpdate {
  let message: OpenStatusUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional PendingUpdate chan_pending = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.chan_pending = _decodePendingUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelOpenUpdate chan_open = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.chan_open = _decodeChannelOpenUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional ReadyForPsbtFunding psbt_fund = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.psbt_fund = _decodeReadyForPsbtFunding(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes pending_chan_id = 4;
      case 4: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface KeyLocator {
  key_family?: number;
  key_index?: number;
}

export function encodeKeyLocator(message: KeyLocator): Uint8Array {
  let bb = popByteBuffer();
  _encodeKeyLocator(message, bb);
  return toUint8Array(bb);
}

function _encodeKeyLocator(message: KeyLocator, bb: ByteBuffer): void {
  // optional int32 key_family = 1;
  let $key_family = message.key_family;
  if ($key_family !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, intToLong($key_family));
  }

  // optional int32 key_index = 2;
  let $key_index = message.key_index;
  if ($key_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($key_index));
  }
}

export function decodeKeyLocator(binary: Uint8Array): KeyLocator {
  return _decodeKeyLocator(wrapByteBuffer(binary));
}

function _decodeKeyLocator(bb: ByteBuffer): KeyLocator {
  let message: KeyLocator = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int32 key_family = 1;
      case 1: {
        message.key_family = readVarint32(bb);
        break;
      }

      // optional int32 key_index = 2;
      case 2: {
        message.key_index = readVarint32(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface KeyDescriptor {
  raw_key_bytes?: Uint8Array;
  key_loc?: KeyLocator;
}

export function encodeKeyDescriptor(message: KeyDescriptor): Uint8Array {
  let bb = popByteBuffer();
  _encodeKeyDescriptor(message, bb);
  return toUint8Array(bb);
}

function _encodeKeyDescriptor(message: KeyDescriptor, bb: ByteBuffer): void {
  // optional bytes raw_key_bytes = 1;
  let $raw_key_bytes = message.raw_key_bytes;
  if ($raw_key_bytes !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $raw_key_bytes.length), writeBytes(bb, $raw_key_bytes);
  }

  // optional KeyLocator key_loc = 2;
  let $key_loc = message.key_loc;
  if ($key_loc !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeKeyLocator($key_loc, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeKeyDescriptor(binary: Uint8Array): KeyDescriptor {
  return _decodeKeyDescriptor(wrapByteBuffer(binary));
}

function _decodeKeyDescriptor(bb: ByteBuffer): KeyDescriptor {
  let message: KeyDescriptor = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes raw_key_bytes = 1;
      case 1: {
        message.raw_key_bytes = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional KeyLocator key_loc = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.key_loc = _decodeKeyLocator(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChanPointShim {
  amt?: Long;
  chan_point?: ChannelPoint;
  local_key?: KeyDescriptor;
  remote_key?: Uint8Array;
  pending_chan_id?: Uint8Array;
  thaw_height?: number;
  musig2?: boolean;
}

export function encodeChanPointShim(message: ChanPointShim): Uint8Array {
  let bb = popByteBuffer();
  _encodeChanPointShim(message, bb);
  return toUint8Array(bb);
}

function _encodeChanPointShim(message: ChanPointShim, bb: ByteBuffer): void {
  // optional int64 amt = 1;
  let $amt = message.amt;
  if ($amt !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $amt);
  }

  // optional ChannelPoint chan_point = 2;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional KeyDescriptor local_key = 3;
  let $local_key = message.local_key;
  if ($local_key !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeKeyDescriptor($local_key, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes remote_key = 4;
  let $remote_key = message.remote_key;
  if ($remote_key !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $remote_key.length), writeBytes(bb, $remote_key);
  }

  // optional bytes pending_chan_id = 5;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 42);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional uint32 thaw_height = 6;
  let $thaw_height = message.thaw_height;
  if ($thaw_height !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $thaw_height);
  }

  // optional bool musig2 = 7;
  let $musig2 = message.musig2;
  if ($musig2 !== undefined) {
    writeVarint32(bb, 56);
    writeByte(bb, $musig2 ? 1 : 0);
  }
}

export function decodeChanPointShim(binary: Uint8Array): ChanPointShim {
  return _decodeChanPointShim(wrapByteBuffer(binary));
}

function _decodeChanPointShim(bb: ByteBuffer): ChanPointShim {
  let message: ChanPointShim = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 amt = 1;
      case 1: {
        message.amt = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional ChannelPoint chan_point = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional KeyDescriptor local_key = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.local_key = _decodeKeyDescriptor(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes remote_key = 4;
      case 4: {
        message.remote_key = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes pending_chan_id = 5;
      case 5: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 thaw_height = 6;
      case 6: {
        message.thaw_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional bool musig2 = 7;
      case 7: {
        message.musig2 = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PsbtShim {
  pending_chan_id?: Uint8Array;
  base_psbt?: Uint8Array;
  no_publish?: boolean;
}

export function encodePsbtShim(message: PsbtShim): Uint8Array {
  let bb = popByteBuffer();
  _encodePsbtShim(message, bb);
  return toUint8Array(bb);
}

function _encodePsbtShim(message: PsbtShim, bb: ByteBuffer): void {
  // optional bytes pending_chan_id = 1;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional bytes base_psbt = 2;
  let $base_psbt = message.base_psbt;
  if ($base_psbt !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $base_psbt.length), writeBytes(bb, $base_psbt);
  }

  // optional bool no_publish = 3;
  let $no_publish = message.no_publish;
  if ($no_publish !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $no_publish ? 1 : 0);
  }
}

export function decodePsbtShim(binary: Uint8Array): PsbtShim {
  return _decodePsbtShim(wrapByteBuffer(binary));
}

function _decodePsbtShim(bb: ByteBuffer): PsbtShim {
  let message: PsbtShim = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes pending_chan_id = 1;
      case 1: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes base_psbt = 2;
      case 2: {
        message.base_psbt = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool no_publish = 3;
      case 3: {
        message.no_publish = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingShim {
  chan_point_shim?: ChanPointShim;
  psbt_shim?: PsbtShim;
}

export function encodeFundingShim(message: FundingShim): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingShim(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingShim(message: FundingShim, bb: ByteBuffer): void {
  // optional ChanPointShim chan_point_shim = 1;
  let $chan_point_shim = message.chan_point_shim;
  if ($chan_point_shim !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChanPointShim($chan_point_shim, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional PsbtShim psbt_shim = 2;
  let $psbt_shim = message.psbt_shim;
  if ($psbt_shim !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodePsbtShim($psbt_shim, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeFundingShim(binary: Uint8Array): FundingShim {
  return _decodeFundingShim(wrapByteBuffer(binary));
}

function _decodeFundingShim(bb: ByteBuffer): FundingShim {
  let message: FundingShim = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChanPointShim chan_point_shim = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.chan_point_shim = _decodeChanPointShim(bb);
        bb.limit = limit;
        break;
      }

      // optional PsbtShim psbt_shim = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.psbt_shim = _decodePsbtShim(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingShimCancel {
  pending_chan_id?: Uint8Array;
}

export function encodeFundingShimCancel(message: FundingShimCancel): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingShimCancel(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingShimCancel(message: FundingShimCancel, bb: ByteBuffer): void {
  // optional bytes pending_chan_id = 1;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }
}

export function decodeFundingShimCancel(binary: Uint8Array): FundingShimCancel {
  return _decodeFundingShimCancel(wrapByteBuffer(binary));
}

function _decodeFundingShimCancel(bb: ByteBuffer): FundingShimCancel {
  let message: FundingShimCancel = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes pending_chan_id = 1;
      case 1: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingPsbtVerify {
  funded_psbt?: Uint8Array;
  pending_chan_id?: Uint8Array;
  skip_finalize?: boolean;
}

export function encodeFundingPsbtVerify(message: FundingPsbtVerify): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingPsbtVerify(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingPsbtVerify(message: FundingPsbtVerify, bb: ByteBuffer): void {
  // optional bytes funded_psbt = 1;
  let $funded_psbt = message.funded_psbt;
  if ($funded_psbt !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $funded_psbt.length), writeBytes(bb, $funded_psbt);
  }

  // optional bytes pending_chan_id = 2;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional bool skip_finalize = 3;
  let $skip_finalize = message.skip_finalize;
  if ($skip_finalize !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $skip_finalize ? 1 : 0);
  }
}

export function decodeFundingPsbtVerify(binary: Uint8Array): FundingPsbtVerify {
  return _decodeFundingPsbtVerify(wrapByteBuffer(binary));
}

function _decodeFundingPsbtVerify(bb: ByteBuffer): FundingPsbtVerify {
  let message: FundingPsbtVerify = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes funded_psbt = 1;
      case 1: {
        message.funded_psbt = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes pending_chan_id = 2;
      case 2: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool skip_finalize = 3;
      case 3: {
        message.skip_finalize = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingPsbtFinalize {
  signed_psbt?: Uint8Array;
  pending_chan_id?: Uint8Array;
  final_raw_tx?: Uint8Array;
}

export function encodeFundingPsbtFinalize(message: FundingPsbtFinalize): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingPsbtFinalize(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingPsbtFinalize(message: FundingPsbtFinalize, bb: ByteBuffer): void {
  // optional bytes signed_psbt = 1;
  let $signed_psbt = message.signed_psbt;
  if ($signed_psbt !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $signed_psbt.length), writeBytes(bb, $signed_psbt);
  }

  // optional bytes pending_chan_id = 2;
  let $pending_chan_id = message.pending_chan_id;
  if ($pending_chan_id !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $pending_chan_id.length), writeBytes(bb, $pending_chan_id);
  }

  // optional bytes final_raw_tx = 3;
  let $final_raw_tx = message.final_raw_tx;
  if ($final_raw_tx !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $final_raw_tx.length), writeBytes(bb, $final_raw_tx);
  }
}

export function decodeFundingPsbtFinalize(binary: Uint8Array): FundingPsbtFinalize {
  return _decodeFundingPsbtFinalize(wrapByteBuffer(binary));
}

function _decodeFundingPsbtFinalize(bb: ByteBuffer): FundingPsbtFinalize {
  let message: FundingPsbtFinalize = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes signed_psbt = 1;
      case 1: {
        message.signed_psbt = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes pending_chan_id = 2;
      case 2: {
        message.pending_chan_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes final_raw_tx = 3;
      case 3: {
        message.final_raw_tx = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingTransitionMsg {
  shim_register?: FundingShim;
  shim_cancel?: FundingShimCancel;
  psbt_verify?: FundingPsbtVerify;
  psbt_finalize?: FundingPsbtFinalize;
}

export function encodeFundingTransitionMsg(message: FundingTransitionMsg): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingTransitionMsg(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingTransitionMsg(message: FundingTransitionMsg, bb: ByteBuffer): void {
  // optional FundingShim shim_register = 1;
  let $shim_register = message.shim_register;
  if ($shim_register !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeFundingShim($shim_register, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional FundingShimCancel shim_cancel = 2;
  let $shim_cancel = message.shim_cancel;
  if ($shim_cancel !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeFundingShimCancel($shim_cancel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional FundingPsbtVerify psbt_verify = 3;
  let $psbt_verify = message.psbt_verify;
  if ($psbt_verify !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeFundingPsbtVerify($psbt_verify, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional FundingPsbtFinalize psbt_finalize = 4;
  let $psbt_finalize = message.psbt_finalize;
  if ($psbt_finalize !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeFundingPsbtFinalize($psbt_finalize, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeFundingTransitionMsg(binary: Uint8Array): FundingTransitionMsg {
  return _decodeFundingTransitionMsg(wrapByteBuffer(binary));
}

function _decodeFundingTransitionMsg(bb: ByteBuffer): FundingTransitionMsg {
  let message: FundingTransitionMsg = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional FundingShim shim_register = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.shim_register = _decodeFundingShim(bb);
        bb.limit = limit;
        break;
      }

      // optional FundingShimCancel shim_cancel = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.shim_cancel = _decodeFundingShimCancel(bb);
        bb.limit = limit;
        break;
      }

      // optional FundingPsbtVerify psbt_verify = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.psbt_verify = _decodeFundingPsbtVerify(bb);
        bb.limit = limit;
        break;
      }

      // optional FundingPsbtFinalize psbt_finalize = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.psbt_finalize = _decodeFundingPsbtFinalize(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FundingStateStepResp {
}

export function encodeFundingStateStepResp(message: FundingStateStepResp): Uint8Array {
  let bb = popByteBuffer();
  _encodeFundingStateStepResp(message, bb);
  return toUint8Array(bb);
}

function _encodeFundingStateStepResp(message: FundingStateStepResp, bb: ByteBuffer): void {
}

export function decodeFundingStateStepResp(binary: Uint8Array): FundingStateStepResp {
  return _decodeFundingStateStepResp(wrapByteBuffer(binary));
}

function _decodeFundingStateStepResp(bb: ByteBuffer): FundingStateStepResp {
  let message: FundingStateStepResp = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PendingHTLC {
  incoming?: boolean;
  amount?: Long;
  outpoint?: string;
  maturity_height?: number;
  blocks_til_maturity?: number;
  stage?: number;
}

export function encodePendingHTLC(message: PendingHTLC): Uint8Array {
  let bb = popByteBuffer();
  _encodePendingHTLC(message, bb);
  return toUint8Array(bb);
}

function _encodePendingHTLC(message: PendingHTLC, bb: ByteBuffer): void {
  // optional bool incoming = 1;
  let $incoming = message.incoming;
  if ($incoming !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $incoming ? 1 : 0);
  }

  // optional int64 amount = 2;
  let $amount = message.amount;
  if ($amount !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $amount);
  }

  // optional string outpoint = 3;
  let $outpoint = message.outpoint;
  if ($outpoint !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $outpoint);
  }

  // optional uint32 maturity_height = 4;
  let $maturity_height = message.maturity_height;
  if ($maturity_height !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $maturity_height);
  }

  // optional int32 blocks_til_maturity = 5;
  let $blocks_til_maturity = message.blocks_til_maturity;
  if ($blocks_til_maturity !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, intToLong($blocks_til_maturity));
  }

  // optional uint32 stage = 6;
  let $stage = message.stage;
  if ($stage !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $stage);
  }
}

export function decodePendingHTLC(binary: Uint8Array): PendingHTLC {
  return _decodePendingHTLC(wrapByteBuffer(binary));
}

function _decodePendingHTLC(bb: ByteBuffer): PendingHTLC {
  let message: PendingHTLC = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool incoming = 1;
      case 1: {
        message.incoming = !!readByte(bb);
        break;
      }

      // optional int64 amount = 2;
      case 2: {
        message.amount = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string outpoint = 3;
      case 3: {
        message.outpoint = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 maturity_height = 4;
      case 4: {
        message.maturity_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional int32 blocks_til_maturity = 5;
      case 5: {
        message.blocks_til_maturity = readVarint32(bb);
        break;
      }

      // optional uint32 stage = 6;
      case 6: {
        message.stage = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PendingChannelsRequest {
  include_raw_tx?: boolean;
}

export function encodePendingChannelsRequest(message: PendingChannelsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodePendingChannelsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodePendingChannelsRequest(message: PendingChannelsRequest, bb: ByteBuffer): void {
  // optional bool include_raw_tx = 1;
  let $include_raw_tx = message.include_raw_tx;
  if ($include_raw_tx !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $include_raw_tx ? 1 : 0);
  }
}

export function decodePendingChannelsRequest(binary: Uint8Array): PendingChannelsRequest {
  return _decodePendingChannelsRequest(wrapByteBuffer(binary));
}

function _decodePendingChannelsRequest(bb: ByteBuffer): PendingChannelsRequest {
  let message: PendingChannelsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool include_raw_tx = 1;
      case 1: {
        message.include_raw_tx = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PendingChannelsResponse {
  total_limbo_balance?: Long;
  pending_open_channels?: PendingOpenChannel[];
  pending_closing_channels?: ClosedChannel[];
  pending_force_closing_channels?: ForceClosedChannel[];
  waiting_close_channels?: WaitingCloseChannel[];
}

export function encodePendingChannelsResponse(message: PendingChannelsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodePendingChannelsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodePendingChannelsResponse(message: PendingChannelsResponse, bb: ByteBuffer): void {
  // optional int64 total_limbo_balance = 1;
  let $total_limbo_balance = message.total_limbo_balance;
  if ($total_limbo_balance !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $total_limbo_balance);
  }

  // repeated PendingOpenChannel pending_open_channels = 2;
  let array$pending_open_channels = message.pending_open_channels;
  if (array$pending_open_channels !== undefined) {
    for (let value of array$pending_open_channels) {
      writeVarint32(bb, 18);
      let nested = popByteBuffer();
      _encodePendingOpenChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated ClosedChannel pending_closing_channels = 3;
  let array$pending_closing_channels = message.pending_closing_channels;
  if (array$pending_closing_channels !== undefined) {
    for (let value of array$pending_closing_channels) {
      writeVarint32(bb, 26);
      let nested = popByteBuffer();
      _encodeClosedChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated ForceClosedChannel pending_force_closing_channels = 4;
  let array$pending_force_closing_channels = message.pending_force_closing_channels;
  if (array$pending_force_closing_channels !== undefined) {
    for (let value of array$pending_force_closing_channels) {
      writeVarint32(bb, 34);
      let nested = popByteBuffer();
      _encodeForceClosedChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated WaitingCloseChannel waiting_close_channels = 5;
  let array$waiting_close_channels = message.waiting_close_channels;
  if (array$waiting_close_channels !== undefined) {
    for (let value of array$waiting_close_channels) {
      writeVarint32(bb, 42);
      let nested = popByteBuffer();
      _encodeWaitingCloseChannel(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodePendingChannelsResponse(binary: Uint8Array): PendingChannelsResponse {
  return _decodePendingChannelsResponse(wrapByteBuffer(binary));
}

function _decodePendingChannelsResponse(bb: ByteBuffer): PendingChannelsResponse {
  let message: PendingChannelsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 total_limbo_balance = 1;
      case 1: {
        message.total_limbo_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated PendingOpenChannel pending_open_channels = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        let values = message.pending_open_channels || (message.pending_open_channels = []);
        values.push(_decodePendingOpenChannel(bb));
        bb.limit = limit;
        break;
      }

      // repeated ClosedChannel pending_closing_channels = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        let values = message.pending_closing_channels || (message.pending_closing_channels = []);
        values.push(_decodeClosedChannel(bb));
        bb.limit = limit;
        break;
      }

      // repeated ForceClosedChannel pending_force_closing_channels = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        let values = message.pending_force_closing_channels || (message.pending_force_closing_channels = []);
        values.push(_decodeForceClosedChannel(bb));
        bb.limit = limit;
        break;
      }

      // repeated WaitingCloseChannel waiting_close_channels = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        let values = message.waiting_close_channels || (message.waiting_close_channels = []);
        values.push(_decodeWaitingCloseChannel(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelEventSubscription {
}

export function encodeChannelEventSubscription(message: ChannelEventSubscription): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelEventSubscription(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelEventSubscription(message: ChannelEventSubscription, bb: ByteBuffer): void {
}

export function decodeChannelEventSubscription(binary: Uint8Array): ChannelEventSubscription {
  return _decodeChannelEventSubscription(wrapByteBuffer(binary));
}

function _decodeChannelEventSubscription(bb: ByteBuffer): ChannelEventSubscription {
  let message: ChannelEventSubscription = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelEventUpdate {
  open_channel?: Channel;
  closed_channel?: ChannelCloseSummary;
  active_channel?: ChannelPoint;
  inactive_channel?: ChannelPoint;
  pending_open_channel?: PendingUpdate;
  fully_resolved_channel?: ChannelPoint;
  type?: UpdateType;
}

export function encodeChannelEventUpdate(message: ChannelEventUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelEventUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelEventUpdate(message: ChannelEventUpdate, bb: ByteBuffer): void {
  // optional Channel open_channel = 1;
  let $open_channel = message.open_channel;
  if ($open_channel !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannel($open_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelCloseSummary closed_channel = 2;
  let $closed_channel = message.closed_channel;
  if ($closed_channel !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeChannelCloseSummary($closed_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelPoint active_channel = 3;
  let $active_channel = message.active_channel;
  if ($active_channel !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeChannelPoint($active_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelPoint inactive_channel = 4;
  let $inactive_channel = message.inactive_channel;
  if ($inactive_channel !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeChannelPoint($inactive_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional PendingUpdate pending_open_channel = 6;
  let $pending_open_channel = message.pending_open_channel;
  if ($pending_open_channel !== undefined) {
    writeVarint32(bb, 50);
    let nested = popByteBuffer();
    _encodePendingUpdate($pending_open_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelPoint fully_resolved_channel = 7;
  let $fully_resolved_channel = message.fully_resolved_channel;
  if ($fully_resolved_channel !== undefined) {
    writeVarint32(bb, 58);
    let nested = popByteBuffer();
    _encodeChannelPoint($fully_resolved_channel, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional UpdateType type = 5;
  let $type = message.type;
  if ($type !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeUpdateType($type, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeChannelEventUpdate(binary: Uint8Array): ChannelEventUpdate {
  return _decodeChannelEventUpdate(wrapByteBuffer(binary));
}

function _decodeChannelEventUpdate(bb: ByteBuffer): ChannelEventUpdate {
  let message: ChannelEventUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional Channel open_channel = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.open_channel = _decodeChannel(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelCloseSummary closed_channel = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.closed_channel = _decodeChannelCloseSummary(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelPoint active_channel = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.active_channel = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelPoint inactive_channel = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.inactive_channel = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional PendingUpdate pending_open_channel = 6;
      case 6: {
        let limit = pushTemporaryLength(bb);
        message.pending_open_channel = _decodePendingUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelPoint fully_resolved_channel = 7;
      case 7: {
        let limit = pushTemporaryLength(bb);
        message.fully_resolved_channel = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional UpdateType type = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.type = _decodeUpdateType(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface WalletAccountBalance {
  confirmed_balance?: Long;
  unconfirmed_balance?: Long;
}

export function encodeWalletAccountBalance(message: WalletAccountBalance): Uint8Array {
  let bb = popByteBuffer();
  _encodeWalletAccountBalance(message, bb);
  return toUint8Array(bb);
}

function _encodeWalletAccountBalance(message: WalletAccountBalance, bb: ByteBuffer): void {
  // optional int64 confirmed_balance = 1;
  let $confirmed_balance = message.confirmed_balance;
  if ($confirmed_balance !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $confirmed_balance);
  }

  // optional int64 unconfirmed_balance = 2;
  let $unconfirmed_balance = message.unconfirmed_balance;
  if ($unconfirmed_balance !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $unconfirmed_balance);
  }
}

export function decodeWalletAccountBalance(binary: Uint8Array): WalletAccountBalance {
  return _decodeWalletAccountBalance(wrapByteBuffer(binary));
}

function _decodeWalletAccountBalance(bb: ByteBuffer): WalletAccountBalance {
  let message: WalletAccountBalance = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 confirmed_balance = 1;
      case 1: {
        message.confirmed_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 unconfirmed_balance = 2;
      case 2: {
        message.unconfirmed_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface WalletBalanceRequest {
  account?: string;
  min_confs?: number;
}

export function encodeWalletBalanceRequest(message: WalletBalanceRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeWalletBalanceRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeWalletBalanceRequest(message: WalletBalanceRequest, bb: ByteBuffer): void {
  // optional string account = 1;
  let $account = message.account;
  if ($account !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $account);
  }

  // optional int32 min_confs = 2;
  let $min_confs = message.min_confs;
  if ($min_confs !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, intToLong($min_confs));
  }
}

export function decodeWalletBalanceRequest(binary: Uint8Array): WalletBalanceRequest {
  return _decodeWalletBalanceRequest(wrapByteBuffer(binary));
}

function _decodeWalletBalanceRequest(bb: ByteBuffer): WalletBalanceRequest {
  let message: WalletBalanceRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string account = 1;
      case 1: {
        message.account = readString(bb, readVarint32(bb));
        break;
      }

      // optional int32 min_confs = 2;
      case 2: {
        message.min_confs = readVarint32(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface WalletBalanceResponse {
  total_balance?: Long;
  confirmed_balance?: Long;
  unconfirmed_balance?: Long;
  locked_balance?: Long;
  reserved_balance_anchor_chan?: Long;
  account_balance?: { [key: string]: WalletAccountBalance };
}

export function encodeWalletBalanceResponse(message: WalletBalanceResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeWalletBalanceResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeWalletBalanceResponse(message: WalletBalanceResponse, bb: ByteBuffer): void {
  // optional int64 total_balance = 1;
  let $total_balance = message.total_balance;
  if ($total_balance !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $total_balance);
  }

  // optional int64 confirmed_balance = 2;
  let $confirmed_balance = message.confirmed_balance;
  if ($confirmed_balance !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $confirmed_balance);
  }

  // optional int64 unconfirmed_balance = 3;
  let $unconfirmed_balance = message.unconfirmed_balance;
  if ($unconfirmed_balance !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $unconfirmed_balance);
  }

  // optional int64 locked_balance = 5;
  let $locked_balance = message.locked_balance;
  if ($locked_balance !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $locked_balance);
  }

  // optional int64 reserved_balance_anchor_chan = 6;
  let $reserved_balance_anchor_chan = message.reserved_balance_anchor_chan;
  if ($reserved_balance_anchor_chan !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $reserved_balance_anchor_chan);
  }

  // optional map<string, WalletAccountBalance> account_balance = 4;
  let map$account_balance = message.account_balance;
  if (map$account_balance !== undefined) {
    for (let key in map$account_balance) {
      let nested = popByteBuffer();
      let value = map$account_balance[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeWalletAccountBalance(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 34);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeWalletBalanceResponse(binary: Uint8Array): WalletBalanceResponse {
  return _decodeWalletBalanceResponse(wrapByteBuffer(binary));
}

function _decodeWalletBalanceResponse(bb: ByteBuffer): WalletBalanceResponse {
  let message: WalletBalanceResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 total_balance = 1;
      case 1: {
        message.total_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 confirmed_balance = 2;
      case 2: {
        message.confirmed_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 unconfirmed_balance = 3;
      case 3: {
        message.unconfirmed_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 locked_balance = 5;
      case 5: {
        message.locked_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 reserved_balance_anchor_chan = 6;
      case 6: {
        message.reserved_balance_anchor_chan = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional map<string, WalletAccountBalance> account_balance = 4;
      case 4: {
        let values = message.account_balance || (message.account_balance = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: WalletAccountBalance | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeWalletAccountBalance(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: account_balance");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Amount {
  sat?: Long;
  msat?: Long;
}

export function encodeAmount(message: Amount): Uint8Array {
  let bb = popByteBuffer();
  _encodeAmount(message, bb);
  return toUint8Array(bb);
}

function _encodeAmount(message: Amount, bb: ByteBuffer): void {
  // optional uint64 sat = 1;
  let $sat = message.sat;
  if ($sat !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $sat);
  }

  // optional uint64 msat = 2;
  let $msat = message.msat;
  if ($msat !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $msat);
  }
}

export function decodeAmount(binary: Uint8Array): Amount {
  return _decodeAmount(wrapByteBuffer(binary));
}

function _decodeAmount(bb: ByteBuffer): Amount {
  let message: Amount = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 sat = 1;
      case 1: {
        message.sat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 msat = 2;
      case 2: {
        message.msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelBalanceRequest {
}

export function encodeChannelBalanceRequest(message: ChannelBalanceRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelBalanceRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelBalanceRequest(message: ChannelBalanceRequest, bb: ByteBuffer): void {
}

export function decodeChannelBalanceRequest(binary: Uint8Array): ChannelBalanceRequest {
  return _decodeChannelBalanceRequest(wrapByteBuffer(binary));
}

function _decodeChannelBalanceRequest(bb: ByteBuffer): ChannelBalanceRequest {
  let message: ChannelBalanceRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelBalanceResponse {
  balance?: Long;
  pending_open_balance?: Long;
  local_balance?: Amount;
  remote_balance?: Amount;
  unsettled_local_balance?: Amount;
  unsettled_remote_balance?: Amount;
  pending_open_local_balance?: Amount;
  pending_open_remote_balance?: Amount;
}

export function encodeChannelBalanceResponse(message: ChannelBalanceResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelBalanceResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelBalanceResponse(message: ChannelBalanceResponse, bb: ByteBuffer): void {
  // optional int64 balance = 1;
  let $balance = message.balance;
  if ($balance !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $balance);
  }

  // optional int64 pending_open_balance = 2;
  let $pending_open_balance = message.pending_open_balance;
  if ($pending_open_balance !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $pending_open_balance);
  }

  // optional Amount local_balance = 3;
  let $local_balance = message.local_balance;
  if ($local_balance !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeAmount($local_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Amount remote_balance = 4;
  let $remote_balance = message.remote_balance;
  if ($remote_balance !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeAmount($remote_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Amount unsettled_local_balance = 5;
  let $unsettled_local_balance = message.unsettled_local_balance;
  if ($unsettled_local_balance !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeAmount($unsettled_local_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Amount unsettled_remote_balance = 6;
  let $unsettled_remote_balance = message.unsettled_remote_balance;
  if ($unsettled_remote_balance !== undefined) {
    writeVarint32(bb, 50);
    let nested = popByteBuffer();
    _encodeAmount($unsettled_remote_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Amount pending_open_local_balance = 7;
  let $pending_open_local_balance = message.pending_open_local_balance;
  if ($pending_open_local_balance !== undefined) {
    writeVarint32(bb, 58);
    let nested = popByteBuffer();
    _encodeAmount($pending_open_local_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Amount pending_open_remote_balance = 8;
  let $pending_open_remote_balance = message.pending_open_remote_balance;
  if ($pending_open_remote_balance !== undefined) {
    writeVarint32(bb, 66);
    let nested = popByteBuffer();
    _encodeAmount($pending_open_remote_balance, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeChannelBalanceResponse(binary: Uint8Array): ChannelBalanceResponse {
  return _decodeChannelBalanceResponse(wrapByteBuffer(binary));
}

function _decodeChannelBalanceResponse(bb: ByteBuffer): ChannelBalanceResponse {
  let message: ChannelBalanceResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional int64 balance = 1;
      case 1: {
        message.balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 pending_open_balance = 2;
      case 2: {
        message.pending_open_balance = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional Amount local_balance = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.local_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      // optional Amount remote_balance = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.remote_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      // optional Amount unsettled_local_balance = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.unsettled_local_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      // optional Amount unsettled_remote_balance = 6;
      case 6: {
        let limit = pushTemporaryLength(bb);
        message.unsettled_remote_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      // optional Amount pending_open_local_balance = 7;
      case 7: {
        let limit = pushTemporaryLength(bb);
        message.pending_open_local_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      // optional Amount pending_open_remote_balance = 8;
      case 8: {
        let limit = pushTemporaryLength(bb);
        message.pending_open_remote_balance = _decodeAmount(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface QueryRoutesRequest {
  pub_key?: string;
  amt?: Long;
  amt_msat?: Long;
  3?: reserved;
  final_cltv_delta?: number;
  fee_limit?: FeeLimit;
  ignored_nodes?: Uint8Array[];
  ignored_edges?: EdgeLocator[];
  source_pub_key?: string;
  use_mission_control?: boolean;
  ignored_pairs?: NodePair[];
  cltv_limit?: number;
  dest_custom_records?: { [key: string]: Uint8Array };
  outgoing_chan_id?: Long;
  last_hop_pubkey?: Uint8Array;
  route_hints?: lnrpc.RouteHint[];
  blinded_payment_paths?: BlindedPaymentPath[];
  dest_features?: lnrpc.FeatureBit[];
  time_pref?: number;
}

export function encodeQueryRoutesRequest(message: QueryRoutesRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeQueryRoutesRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeQueryRoutesRequest(message: QueryRoutesRequest, bb: ByteBuffer): void {
  // optional string pub_key = 1;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pub_key);
  }

  // optional int64 amt = 2;
  let $amt = message.amt;
  if ($amt !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $amt);
  }

  // optional int64 amt_msat = 12;
  let $amt_msat = message.amt_msat;
  if ($amt_msat !== undefined) {
    writeVarint32(bb, 96);
    writeVarint64(bb, $amt_msat);
  }

  // optional reserved 3 = 0;
  let $3 = message.3;
  if ($3 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($3, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int32 final_cltv_delta = 4;
  let $final_cltv_delta = message.final_cltv_delta;
  if ($final_cltv_delta !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, intToLong($final_cltv_delta));
  }

  // optional FeeLimit fee_limit = 5;
  let $fee_limit = message.fee_limit;
  if ($fee_limit !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeFeeLimit($fee_limit, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // repeated bytes ignored_nodes = 6;
  let array$ignored_nodes = message.ignored_nodes;
  if (array$ignored_nodes !== undefined) {
    for (let value of array$ignored_nodes) {
      writeVarint32(bb, 50);
      writeVarint32(bb, value.length), writeBytes(bb, value);
    }
  }

  // repeated EdgeLocator ignored_edges = 7;
  let array$ignored_edges = message.ignored_edges;
  if (array$ignored_edges !== undefined) {
    for (let value of array$ignored_edges) {
      writeVarint32(bb, 58);
      let nested = popByteBuffer();
      _encodeEdgeLocator(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional string source_pub_key = 8;
  let $source_pub_key = message.source_pub_key;
  if ($source_pub_key !== undefined) {
    writeVarint32(bb, 66);
    writeString(bb, $source_pub_key);
  }

  // optional bool use_mission_control = 9;
  let $use_mission_control = message.use_mission_control;
  if ($use_mission_control !== undefined) {
    writeVarint32(bb, 72);
    writeByte(bb, $use_mission_control ? 1 : 0);
  }

  // repeated NodePair ignored_pairs = 10;
  let array$ignored_pairs = message.ignored_pairs;
  if (array$ignored_pairs !== undefined) {
    for (let value of array$ignored_pairs) {
      writeVarint32(bb, 82);
      let nested = popByteBuffer();
      _encodeNodePair(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint32 cltv_limit = 11;
  let $cltv_limit = message.cltv_limit;
  if ($cltv_limit !== undefined) {
    writeVarint32(bb, 88);
    writeVarint32(bb, $cltv_limit);
  }

  // optional map<uint64, bytes> dest_custom_records = 13;
  let map$dest_custom_records = message.dest_custom_records;
  if (map$dest_custom_records !== undefined) {
    for (let key in map$dest_custom_records) {
      let nested = popByteBuffer();
      let value = map$dest_custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 106);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 outgoing_chan_id = 14;
  let $outgoing_chan_id = message.outgoing_chan_id;
  if ($outgoing_chan_id !== undefined) {
    writeVarint32(bb, 112);
    writeVarint64(bb, $outgoing_chan_id);
  }

  // optional bytes last_hop_pubkey = 15;
  let $last_hop_pubkey = message.last_hop_pubkey;
  if ($last_hop_pubkey !== undefined) {
    writeVarint32(bb, 122);
    writeVarint32(bb, $last_hop_pubkey.length), writeBytes(bb, $last_hop_pubkey);
  }

  // repeated lnrpc.RouteHint route_hints = 16;
  let array$route_hints = message.route_hints;
  if (array$route_hints !== undefined) {
    for (let value of array$route_hints) {
      writeVarint32(bb, 130);
      let nested = popByteBuffer();
      _encodelnrpc.RouteHint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated BlindedPaymentPath blinded_payment_paths = 19;
  let array$blinded_payment_paths = message.blinded_payment_paths;
  if (array$blinded_payment_paths !== undefined) {
    for (let value of array$blinded_payment_paths) {
      writeVarint32(bb, 154);
      let nested = popByteBuffer();
      _encodeBlindedPaymentPath(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated lnrpc.FeatureBit dest_features = 17;
  let array$dest_features = message.dest_features;
  if (array$dest_features !== undefined) {
    for (let value of array$dest_features) {
      writeVarint32(bb, 138);
      let nested = popByteBuffer();
      _encodelnrpc.FeatureBit(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional double time_pref = 18;
  let $time_pref = message.time_pref;
  if ($time_pref !== undefined) {
    writeVarint32(bb, 145);
    writeDouble(bb, $time_pref);
  }
}

export function decodeQueryRoutesRequest(binary: Uint8Array): QueryRoutesRequest {
  return _decodeQueryRoutesRequest(wrapByteBuffer(binary));
}

function _decodeQueryRoutesRequest(bb: ByteBuffer): QueryRoutesRequest {
  let message: QueryRoutesRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pub_key = 1;
      case 1: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 amt = 2;
      case 2: {
        message.amt = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_msat = 12;
      case 12: {
        message.amt_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional reserved 3 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.3 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // optional int32 final_cltv_delta = 4;
      case 4: {
        message.final_cltv_delta = readVarint32(bb);
        break;
      }

      // optional FeeLimit fee_limit = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.fee_limit = _decodeFeeLimit(bb);
        bb.limit = limit;
        break;
      }

      // repeated bytes ignored_nodes = 6;
      case 6: {
        let values = message.ignored_nodes || (message.ignored_nodes = []);
        values.push(readBytes(bb, readVarint32(bb)));
        break;
      }

      // repeated EdgeLocator ignored_edges = 7;
      case 7: {
        let limit = pushTemporaryLength(bb);
        let values = message.ignored_edges || (message.ignored_edges = []);
        values.push(_decodeEdgeLocator(bb));
        bb.limit = limit;
        break;
      }

      // optional string source_pub_key = 8;
      case 8: {
        message.source_pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool use_mission_control = 9;
      case 9: {
        message.use_mission_control = !!readByte(bb);
        break;
      }

      // repeated NodePair ignored_pairs = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        let values = message.ignored_pairs || (message.ignored_pairs = []);
        values.push(_decodeNodePair(bb));
        bb.limit = limit;
        break;
      }

      // optional uint32 cltv_limit = 11;
      case 11: {
        message.cltv_limit = readVarint32(bb) >>> 0;
        break;
      }

      // optional map<uint64, bytes> dest_custom_records = 13;
      case 13: {
        let values = message.dest_custom_records || (message.dest_custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: dest_custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional uint64 outgoing_chan_id = 14;
      case 14: {
        message.outgoing_chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes last_hop_pubkey = 15;
      case 15: {
        message.last_hop_pubkey = readBytes(bb, readVarint32(bb));
        break;
      }

      // repeated lnrpc.RouteHint route_hints = 16;
      case 16: {
        let limit = pushTemporaryLength(bb);
        let values = message.route_hints || (message.route_hints = []);
        values.push(_decodelnrpc.RouteHint(bb));
        bb.limit = limit;
        break;
      }

      // repeated BlindedPaymentPath blinded_payment_paths = 19;
      case 19: {
        let limit = pushTemporaryLength(bb);
        let values = message.blinded_payment_paths || (message.blinded_payment_paths = []);
        values.push(_decodeBlindedPaymentPath(bb));
        bb.limit = limit;
        break;
      }

      // repeated lnrpc.FeatureBit dest_features = 17;
      case 17: {
        let limit = pushTemporaryLength(bb);
        let values = message.dest_features || (message.dest_features = []);
        values.push(_decodelnrpc.FeatureBit(bb));
        bb.limit = limit;
        break;
      }

      // optional double time_pref = 18;
      case 18: {
        message.time_pref = readDouble(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodePair {
  from?: Uint8Array;
  to?: Uint8Array;
}

export function encodeNodePair(message: NodePair): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodePair(message, bb);
  return toUint8Array(bb);
}

function _encodeNodePair(message: NodePair, bb: ByteBuffer): void {
  // optional bytes from = 1;
  let $from = message.from;
  if ($from !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $from.length), writeBytes(bb, $from);
  }

  // optional bytes to = 2;
  let $to = message.to;
  if ($to !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $to.length), writeBytes(bb, $to);
  }
}

export function decodeNodePair(binary: Uint8Array): NodePair {
  return _decodeNodePair(wrapByteBuffer(binary));
}

function _decodeNodePair(bb: ByteBuffer): NodePair {
  let message: NodePair = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes from = 1;
      case 1: {
        message.from = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes to = 2;
      case 2: {
        message.to = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface EdgeLocator {
  channel_id?: Long;
  direction_reverse?: boolean;
}

export function encodeEdgeLocator(message: EdgeLocator): Uint8Array {
  let bb = popByteBuffer();
  _encodeEdgeLocator(message, bb);
  return toUint8Array(bb);
}

function _encodeEdgeLocator(message: EdgeLocator, bb: ByteBuffer): void {
  // optional uint64 channel_id = 1;
  let $channel_id = message.channel_id;
  if ($channel_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $channel_id);
  }

  // optional bool direction_reverse = 2;
  let $direction_reverse = message.direction_reverse;
  if ($direction_reverse !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $direction_reverse ? 1 : 0);
  }
}

export function decodeEdgeLocator(binary: Uint8Array): EdgeLocator {
  return _decodeEdgeLocator(wrapByteBuffer(binary));
}

function _decodeEdgeLocator(bb: ByteBuffer): EdgeLocator {
  let message: EdgeLocator = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 channel_id = 1;
      case 1: {
        message.channel_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool direction_reverse = 2;
      case 2: {
        message.direction_reverse = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface QueryRoutesResponse {
  routes?: Route[];
  success_prob?: number;
}

export function encodeQueryRoutesResponse(message: QueryRoutesResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeQueryRoutesResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeQueryRoutesResponse(message: QueryRoutesResponse, bb: ByteBuffer): void {
  // repeated Route routes = 1;
  let array$routes = message.routes;
  if (array$routes !== undefined) {
    for (let value of array$routes) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeRoute(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional double success_prob = 2;
  let $success_prob = message.success_prob;
  if ($success_prob !== undefined) {
    writeVarint32(bb, 17);
    writeDouble(bb, $success_prob);
  }
}

export function decodeQueryRoutesResponse(binary: Uint8Array): QueryRoutesResponse {
  return _decodeQueryRoutesResponse(wrapByteBuffer(binary));
}

function _decodeQueryRoutesResponse(bb: ByteBuffer): QueryRoutesResponse {
  let message: QueryRoutesResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Route routes = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.routes || (message.routes = []);
        values.push(_decodeRoute(bb));
        bb.limit = limit;
        break;
      }

      // optional double success_prob = 2;
      case 2: {
        message.success_prob = readDouble(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Hop {
  chan_id?: Long;
  chan_capacity?: Long;
  amt_to_forward?: Long;
  fee?: Long;
  expiry?: number;
  amt_to_forward_msat?: Long;
  fee_msat?: Long;
  pub_key?: string;
  tlv_payload?: boolean;
  mpp_record?: MPPRecord;
  amp_record?: AMPRecord;
  custom_records?: { [key: string]: Uint8Array };
  metadata?: Uint8Array;
  blinding_point?: Uint8Array;
  encrypted_data?: Uint8Array;
  total_amt_msat?: Long;
}

export function encodeHop(message: Hop): Uint8Array {
  let bb = popByteBuffer();
  _encodeHop(message, bb);
  return toUint8Array(bb);
}

function _encodeHop(message: Hop, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }

  // optional int64 chan_capacity = 2;
  let $chan_capacity = message.chan_capacity;
  if ($chan_capacity !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $chan_capacity);
  }

  // optional int64 amt_to_forward = 3;
  let $amt_to_forward = message.amt_to_forward;
  if ($amt_to_forward !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $amt_to_forward);
  }

  // optional int64 fee = 4;
  let $fee = message.fee;
  if ($fee !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $fee);
  }

  // optional uint32 expiry = 5;
  let $expiry = message.expiry;
  if ($expiry !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $expiry);
  }

  // optional int64 amt_to_forward_msat = 6;
  let $amt_to_forward_msat = message.amt_to_forward_msat;
  if ($amt_to_forward_msat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $amt_to_forward_msat);
  }

  // optional int64 fee_msat = 7;
  let $fee_msat = message.fee_msat;
  if ($fee_msat !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $fee_msat);
  }

  // optional string pub_key = 8;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 66);
    writeString(bb, $pub_key);
  }

  // optional bool tlv_payload = 9;
  let $tlv_payload = message.tlv_payload;
  if ($tlv_payload !== undefined) {
    writeVarint32(bb, 72);
    writeByte(bb, $tlv_payload ? 1 : 0);
  }

  // optional MPPRecord mpp_record = 10;
  let $mpp_record = message.mpp_record;
  if ($mpp_record !== undefined) {
    writeVarint32(bb, 82);
    let nested = popByteBuffer();
    _encodeMPPRecord($mpp_record, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional AMPRecord amp_record = 12;
  let $amp_record = message.amp_record;
  if ($amp_record !== undefined) {
    writeVarint32(bb, 98);
    let nested = popByteBuffer();
    _encodeAMPRecord($amp_record, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional map<uint64, bytes> custom_records = 11;
  let map$custom_records = message.custom_records;
  if (map$custom_records !== undefined) {
    for (let key in map$custom_records) {
      let nested = popByteBuffer();
      let value = map$custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 90);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bytes metadata = 13;
  let $metadata = message.metadata;
  if ($metadata !== undefined) {
    writeVarint32(bb, 106);
    writeVarint32(bb, $metadata.length), writeBytes(bb, $metadata);
  }

  // optional bytes blinding_point = 14;
  let $blinding_point = message.blinding_point;
  if ($blinding_point !== undefined) {
    writeVarint32(bb, 114);
    writeVarint32(bb, $blinding_point.length), writeBytes(bb, $blinding_point);
  }

  // optional bytes encrypted_data = 15;
  let $encrypted_data = message.encrypted_data;
  if ($encrypted_data !== undefined) {
    writeVarint32(bb, 122);
    writeVarint32(bb, $encrypted_data.length), writeBytes(bb, $encrypted_data);
  }

  // optional uint64 total_amt_msat = 16;
  let $total_amt_msat = message.total_amt_msat;
  if ($total_amt_msat !== undefined) {
    writeVarint32(bb, 128);
    writeVarint64(bb, $total_amt_msat);
  }
}

export function decodeHop(binary: Uint8Array): Hop {
  return _decodeHop(wrapByteBuffer(binary));
}

function _decodeHop(bb: ByteBuffer): Hop {
  let message: Hop = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 chan_capacity = 2;
      case 2: {
        message.chan_capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_to_forward = 3;
      case 3: {
        message.amt_to_forward = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee = 4;
      case 4: {
        message.fee = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint32 expiry = 5;
      case 5: {
        message.expiry = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 amt_to_forward_msat = 6;
      case 6: {
        message.amt_to_forward_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_msat = 7;
      case 7: {
        message.fee_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string pub_key = 8;
      case 8: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool tlv_payload = 9;
      case 9: {
        message.tlv_payload = !!readByte(bb);
        break;
      }

      // optional MPPRecord mpp_record = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        message.mpp_record = _decodeMPPRecord(bb);
        bb.limit = limit;
        break;
      }

      // optional AMPRecord amp_record = 12;
      case 12: {
        let limit = pushTemporaryLength(bb);
        message.amp_record = _decodeAMPRecord(bb);
        bb.limit = limit;
        break;
      }

      // optional map<uint64, bytes> custom_records = 11;
      case 11: {
        let values = message.custom_records || (message.custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional bytes metadata = 13;
      case 13: {
        message.metadata = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes blinding_point = 14;
      case 14: {
        message.blinding_point = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes encrypted_data = 15;
      case 15: {
        message.encrypted_data = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint64 total_amt_msat = 16;
      case 16: {
        message.total_amt_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MPPRecord {
  payment_addr?: Uint8Array;
  total_amt_msat?: Long;
}

export function encodeMPPRecord(message: MPPRecord): Uint8Array {
  let bb = popByteBuffer();
  _encodeMPPRecord(message, bb);
  return toUint8Array(bb);
}

function _encodeMPPRecord(message: MPPRecord, bb: ByteBuffer): void {
  // optional bytes payment_addr = 11;
  let $payment_addr = message.payment_addr;
  if ($payment_addr !== undefined) {
    writeVarint32(bb, 90);
    writeVarint32(bb, $payment_addr.length), writeBytes(bb, $payment_addr);
  }

  // optional int64 total_amt_msat = 10;
  let $total_amt_msat = message.total_amt_msat;
  if ($total_amt_msat !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $total_amt_msat);
  }
}

export function decodeMPPRecord(binary: Uint8Array): MPPRecord {
  return _decodeMPPRecord(wrapByteBuffer(binary));
}

function _decodeMPPRecord(bb: ByteBuffer): MPPRecord {
  let message: MPPRecord = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes payment_addr = 11;
      case 11: {
        message.payment_addr = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int64 total_amt_msat = 10;
      case 10: {
        message.total_amt_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AMPRecord {
  root_share?: Uint8Array;
  set_id?: Uint8Array;
  child_index?: number;
}

export function encodeAMPRecord(message: AMPRecord): Uint8Array {
  let bb = popByteBuffer();
  _encodeAMPRecord(message, bb);
  return toUint8Array(bb);
}

function _encodeAMPRecord(message: AMPRecord, bb: ByteBuffer): void {
  // optional bytes root_share = 1;
  let $root_share = message.root_share;
  if ($root_share !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $root_share.length), writeBytes(bb, $root_share);
  }

  // optional bytes set_id = 2;
  let $set_id = message.set_id;
  if ($set_id !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $set_id.length), writeBytes(bb, $set_id);
  }

  // optional uint32 child_index = 3;
  let $child_index = message.child_index;
  if ($child_index !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $child_index);
  }
}

export function decodeAMPRecord(binary: Uint8Array): AMPRecord {
  return _decodeAMPRecord(wrapByteBuffer(binary));
}

function _decodeAMPRecord(bb: ByteBuffer): AMPRecord {
  let message: AMPRecord = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes root_share = 1;
      case 1: {
        message.root_share = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes set_id = 2;
      case 2: {
        message.set_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 child_index = 3;
      case 3: {
        message.child_index = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Route {
  total_time_lock?: number;
  total_fees?: Long;
  total_amt?: Long;
  hops?: Hop[];
  total_fees_msat?: Long;
  total_amt_msat?: Long;
}

export function encodeRoute(message: Route): Uint8Array {
  let bb = popByteBuffer();
  _encodeRoute(message, bb);
  return toUint8Array(bb);
}

function _encodeRoute(message: Route, bb: ByteBuffer): void {
  // optional uint32 total_time_lock = 1;
  let $total_time_lock = message.total_time_lock;
  if ($total_time_lock !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, $total_time_lock);
  }

  // optional int64 total_fees = 2;
  let $total_fees = message.total_fees;
  if ($total_fees !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $total_fees);
  }

  // optional int64 total_amt = 3;
  let $total_amt = message.total_amt;
  if ($total_amt !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $total_amt);
  }

  // repeated Hop hops = 4;
  let array$hops = message.hops;
  if (array$hops !== undefined) {
    for (let value of array$hops) {
      writeVarint32(bb, 34);
      let nested = popByteBuffer();
      _encodeHop(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional int64 total_fees_msat = 5;
  let $total_fees_msat = message.total_fees_msat;
  if ($total_fees_msat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $total_fees_msat);
  }

  // optional int64 total_amt_msat = 6;
  let $total_amt_msat = message.total_amt_msat;
  if ($total_amt_msat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $total_amt_msat);
  }
}

export function decodeRoute(binary: Uint8Array): Route {
  return _decodeRoute(wrapByteBuffer(binary));
}

function _decodeRoute(bb: ByteBuffer): Route {
  let message: Route = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint32 total_time_lock = 1;
      case 1: {
        message.total_time_lock = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 total_fees = 2;
      case 2: {
        message.total_fees = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 total_amt = 3;
      case 3: {
        message.total_amt = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated Hop hops = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        let values = message.hops || (message.hops = []);
        values.push(_decodeHop(bb));
        bb.limit = limit;
        break;
      }

      // optional int64 total_fees_msat = 5;
      case 5: {
        message.total_fees_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 total_amt_msat = 6;
      case 6: {
        message.total_amt_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeInfoRequest {
  pub_key?: string;
  include_channels?: boolean;
}

export function encodeNodeInfoRequest(message: NodeInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeInfoRequest(message: NodeInfoRequest, bb: ByteBuffer): void {
  // optional string pub_key = 1;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pub_key);
  }

  // optional bool include_channels = 2;
  let $include_channels = message.include_channels;
  if ($include_channels !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $include_channels ? 1 : 0);
  }
}

export function decodeNodeInfoRequest(binary: Uint8Array): NodeInfoRequest {
  return _decodeNodeInfoRequest(wrapByteBuffer(binary));
}

function _decodeNodeInfoRequest(bb: ByteBuffer): NodeInfoRequest {
  let message: NodeInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pub_key = 1;
      case 1: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool include_channels = 2;
      case 2: {
        message.include_channels = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeInfo {
  node?: LightningNode;
  num_channels?: number;
  total_capacity?: Long;
  channels?: ChannelEdge[];
}

export function encodeNodeInfo(message: NodeInfo): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeInfo(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeInfo(message: NodeInfo, bb: ByteBuffer): void {
  // optional LightningNode node = 1;
  let $node = message.node;
  if ($node !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeLightningNode($node, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint32 num_channels = 2;
  let $num_channels = message.num_channels;
  if ($num_channels !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, $num_channels);
  }

  // optional int64 total_capacity = 3;
  let $total_capacity = message.total_capacity;
  if ($total_capacity !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $total_capacity);
  }

  // repeated ChannelEdge channels = 4;
  let array$channels = message.channels;
  if (array$channels !== undefined) {
    for (let value of array$channels) {
      writeVarint32(bb, 34);
      let nested = popByteBuffer();
      _encodeChannelEdge(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeNodeInfo(binary: Uint8Array): NodeInfo {
  return _decodeNodeInfo(wrapByteBuffer(binary));
}

function _decodeNodeInfo(bb: ByteBuffer): NodeInfo {
  let message: NodeInfo = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional LightningNode node = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.node = _decodeLightningNode(bb);
        bb.limit = limit;
        break;
      }

      // optional uint32 num_channels = 2;
      case 2: {
        message.num_channels = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 total_capacity = 3;
      case 3: {
        message.total_capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated ChannelEdge channels = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        let values = message.channels || (message.channels = []);
        values.push(_decodeChannelEdge(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface LightningNode {
  last_update?: number;
  pub_key?: string;
  alias?: string;
  addresses?: NodeAddress[];
  color?: string;
  features?: { [key: number]: Feature };
  custom_records?: { [key: string]: Uint8Array };
}

export function encodeLightningNode(message: LightningNode): Uint8Array {
  let bb = popByteBuffer();
  _encodeLightningNode(message, bb);
  return toUint8Array(bb);
}

function _encodeLightningNode(message: LightningNode, bb: ByteBuffer): void {
  // optional uint32 last_update = 1;
  let $last_update = message.last_update;
  if ($last_update !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, $last_update);
  }

  // optional string pub_key = 2;
  let $pub_key = message.pub_key;
  if ($pub_key !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $pub_key);
  }

  // optional string alias = 3;
  let $alias = message.alias;
  if ($alias !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $alias);
  }

  // repeated NodeAddress addresses = 4;
  let array$addresses = message.addresses;
  if (array$addresses !== undefined) {
    for (let value of array$addresses) {
      writeVarint32(bb, 34);
      let nested = popByteBuffer();
      _encodeNodeAddress(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional string color = 5;
  let $color = message.color;
  if ($color !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $color);
  }

  // optional map<uint32, Feature> features = 6;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 50);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional map<uint64, bytes> custom_records = 7;
  let map$custom_records = message.custom_records;
  if (map$custom_records !== undefined) {
    for (let key in map$custom_records) {
      let nested = popByteBuffer();
      let value = map$custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 58);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeLightningNode(binary: Uint8Array): LightningNode {
  return _decodeLightningNode(wrapByteBuffer(binary));
}

function _decodeLightningNode(bb: ByteBuffer): LightningNode {
  let message: LightningNode = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint32 last_update = 1;
      case 1: {
        message.last_update = readVarint32(bb) >>> 0;
        break;
      }

      // optional string pub_key = 2;
      case 2: {
        message.pub_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional string alias = 3;
      case 3: {
        message.alias = readString(bb, readVarint32(bb));
        break;
      }

      // repeated NodeAddress addresses = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        let values = message.addresses || (message.addresses = []);
        values.push(_decodeNodeAddress(bb));
        bb.limit = limit;
        break;
      }

      // optional string color = 5;
      case 5: {
        message.color = readString(bb, readVarint32(bb));
        break;
      }

      // optional map<uint32, Feature> features = 6;
      case 6: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional map<uint64, bytes> custom_records = 7;
      case 7: {
        let values = message.custom_records || (message.custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeAddress {
  network?: string;
  addr?: string;
}

export function encodeNodeAddress(message: NodeAddress): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeAddress(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeAddress(message: NodeAddress, bb: ByteBuffer): void {
  // optional string network = 1;
  let $network = message.network;
  if ($network !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $network);
  }

  // optional string addr = 2;
  let $addr = message.addr;
  if ($addr !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $addr);
  }
}

export function decodeNodeAddress(binary: Uint8Array): NodeAddress {
  return _decodeNodeAddress(wrapByteBuffer(binary));
}

function _decodeNodeAddress(bb: ByteBuffer): NodeAddress {
  let message: NodeAddress = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string network = 1;
      case 1: {
        message.network = readString(bb, readVarint32(bb));
        break;
      }

      // optional string addr = 2;
      case 2: {
        message.addr = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RoutingPolicy {
  time_lock_delta?: number;
  min_htlc?: Long;
  fee_base_msat?: Long;
  fee_rate_milli_msat?: Long;
  disabled?: boolean;
  max_htlc_msat?: Long;
  last_update?: number;
  custom_records?: { [key: string]: Uint8Array };
}

export function encodeRoutingPolicy(message: RoutingPolicy): Uint8Array {
  let bb = popByteBuffer();
  _encodeRoutingPolicy(message, bb);
  return toUint8Array(bb);
}

function _encodeRoutingPolicy(message: RoutingPolicy, bb: ByteBuffer): void {
  // optional uint32 time_lock_delta = 1;
  let $time_lock_delta = message.time_lock_delta;
  if ($time_lock_delta !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, $time_lock_delta);
  }

  // optional int64 min_htlc = 2;
  let $min_htlc = message.min_htlc;
  if ($min_htlc !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $min_htlc);
  }

  // optional int64 fee_base_msat = 3;
  let $fee_base_msat = message.fee_base_msat;
  if ($fee_base_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $fee_base_msat);
  }

  // optional int64 fee_rate_milli_msat = 4;
  let $fee_rate_milli_msat = message.fee_rate_milli_msat;
  if ($fee_rate_milli_msat !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $fee_rate_milli_msat);
  }

  // optional bool disabled = 5;
  let $disabled = message.disabled;
  if ($disabled !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $disabled ? 1 : 0);
  }

  // optional uint64 max_htlc_msat = 6;
  let $max_htlc_msat = message.max_htlc_msat;
  if ($max_htlc_msat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $max_htlc_msat);
  }

  // optional uint32 last_update = 7;
  let $last_update = message.last_update;
  if ($last_update !== undefined) {
    writeVarint32(bb, 56);
    writeVarint32(bb, $last_update);
  }

  // optional map<uint64, bytes> custom_records = 8;
  let map$custom_records = message.custom_records;
  if (map$custom_records !== undefined) {
    for (let key in map$custom_records) {
      let nested = popByteBuffer();
      let value = map$custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 66);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeRoutingPolicy(binary: Uint8Array): RoutingPolicy {
  return _decodeRoutingPolicy(wrapByteBuffer(binary));
}

function _decodeRoutingPolicy(bb: ByteBuffer): RoutingPolicy {
  let message: RoutingPolicy = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint32 time_lock_delta = 1;
      case 1: {
        message.time_lock_delta = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 min_htlc = 2;
      case 2: {
        message.min_htlc = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_base_msat = 3;
      case 3: {
        message.fee_base_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_rate_milli_msat = 4;
      case 4: {
        message.fee_rate_milli_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool disabled = 5;
      case 5: {
        message.disabled = !!readByte(bb);
        break;
      }

      // optional uint64 max_htlc_msat = 6;
      case 6: {
        message.max_htlc_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 last_update = 7;
      case 7: {
        message.last_update = readVarint32(bb) >>> 0;
        break;
      }

      // optional map<uint64, bytes> custom_records = 8;
      case 8: {
        let values = message.custom_records || (message.custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelEdge {
  channel_id?: Long;
  chan_point?: string;
  last_update?: number;
  node1_pub?: string;
  node2_pub?: string;
  capacity?: Long;
  node1_policy?: RoutingPolicy;
  node2_policy?: RoutingPolicy;
  custom_records?: { [key: string]: Uint8Array };
}

export function encodeChannelEdge(message: ChannelEdge): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelEdge(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelEdge(message: ChannelEdge, bb: ByteBuffer): void {
  // optional uint64 channel_id = 1;
  let $channel_id = message.channel_id;
  if ($channel_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $channel_id);
  }

  // optional string chan_point = 2;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $chan_point);
  }

  // optional uint32 last_update = 3;
  let $last_update = message.last_update;
  if ($last_update !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $last_update);
  }

  // optional string node1_pub = 4;
  let $node1_pub = message.node1_pub;
  if ($node1_pub !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $node1_pub);
  }

  // optional string node2_pub = 5;
  let $node2_pub = message.node2_pub;
  if ($node2_pub !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $node2_pub);
  }

  // optional int64 capacity = 6;
  let $capacity = message.capacity;
  if ($capacity !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $capacity);
  }

  // optional RoutingPolicy node1_policy = 7;
  let $node1_policy = message.node1_policy;
  if ($node1_policy !== undefined) {
    writeVarint32(bb, 58);
    let nested = popByteBuffer();
    _encodeRoutingPolicy($node1_policy, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional RoutingPolicy node2_policy = 8;
  let $node2_policy = message.node2_policy;
  if ($node2_policy !== undefined) {
    writeVarint32(bb, 66);
    let nested = popByteBuffer();
    _encodeRoutingPolicy($node2_policy, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional map<uint64, bytes> custom_records = 9;
  let map$custom_records = message.custom_records;
  if (map$custom_records !== undefined) {
    for (let key in map$custom_records) {
      let nested = popByteBuffer();
      let value = map$custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 74);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeChannelEdge(binary: Uint8Array): ChannelEdge {
  return _decodeChannelEdge(wrapByteBuffer(binary));
}

function _decodeChannelEdge(bb: ByteBuffer): ChannelEdge {
  let message: ChannelEdge = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 channel_id = 1;
      case 1: {
        message.channel_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string chan_point = 2;
      case 2: {
        message.chan_point = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint32 last_update = 3;
      case 3: {
        message.last_update = readVarint32(bb) >>> 0;
        break;
      }

      // optional string node1_pub = 4;
      case 4: {
        message.node1_pub = readString(bb, readVarint32(bb));
        break;
      }

      // optional string node2_pub = 5;
      case 5: {
        message.node2_pub = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 capacity = 6;
      case 6: {
        message.capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional RoutingPolicy node1_policy = 7;
      case 7: {
        let limit = pushTemporaryLength(bb);
        message.node1_policy = _decodeRoutingPolicy(bb);
        bb.limit = limit;
        break;
      }

      // optional RoutingPolicy node2_policy = 8;
      case 8: {
        let limit = pushTemporaryLength(bb);
        message.node2_policy = _decodeRoutingPolicy(bb);
        bb.limit = limit;
        break;
      }

      // optional map<uint64, bytes> custom_records = 9;
      case 9: {
        let values = message.custom_records || (message.custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelGraphRequest {
  include_unannounced?: boolean;
}

export function encodeChannelGraphRequest(message: ChannelGraphRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelGraphRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelGraphRequest(message: ChannelGraphRequest, bb: ByteBuffer): void {
  // optional bool include_unannounced = 1;
  let $include_unannounced = message.include_unannounced;
  if ($include_unannounced !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $include_unannounced ? 1 : 0);
  }
}

export function decodeChannelGraphRequest(binary: Uint8Array): ChannelGraphRequest {
  return _decodeChannelGraphRequest(wrapByteBuffer(binary));
}

function _decodeChannelGraphRequest(bb: ByteBuffer): ChannelGraphRequest {
  let message: ChannelGraphRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool include_unannounced = 1;
      case 1: {
        message.include_unannounced = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelGraph {
  nodes?: LightningNode[];
  edges?: ChannelEdge[];
}

export function encodeChannelGraph(message: ChannelGraph): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelGraph(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelGraph(message: ChannelGraph, bb: ByteBuffer): void {
  // repeated LightningNode nodes = 1;
  let array$nodes = message.nodes;
  if (array$nodes !== undefined) {
    for (let value of array$nodes) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeLightningNode(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated ChannelEdge edges = 2;
  let array$edges = message.edges;
  if (array$edges !== undefined) {
    for (let value of array$edges) {
      writeVarint32(bb, 18);
      let nested = popByteBuffer();
      _encodeChannelEdge(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeChannelGraph(binary: Uint8Array): ChannelGraph {
  return _decodeChannelGraph(wrapByteBuffer(binary));
}

function _decodeChannelGraph(bb: ByteBuffer): ChannelGraph {
  let message: ChannelGraph = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated LightningNode nodes = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.nodes || (message.nodes = []);
        values.push(_decodeLightningNode(bb));
        bb.limit = limit;
        break;
      }

      // repeated ChannelEdge edges = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        let values = message.edges || (message.edges = []);
        values.push(_decodeChannelEdge(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeMetricsRequest {
  types?: NodeMetricType[];
}

export function encodeNodeMetricsRequest(message: NodeMetricsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeMetricsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeMetricsRequest(message: NodeMetricsRequest, bb: ByteBuffer): void {
  // repeated NodeMetricType types = 1;
  let array$types = message.types;
  if (array$types !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$types) {
      writeVarint32(packed, encodeNodeMetricType[value]);
    }
    writeVarint32(bb, 10);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }
}

export function decodeNodeMetricsRequest(binary: Uint8Array): NodeMetricsRequest {
  return _decodeNodeMetricsRequest(wrapByteBuffer(binary));
}

function _decodeNodeMetricsRequest(bb: ByteBuffer): NodeMetricsRequest {
  let message: NodeMetricsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated NodeMetricType types = 1;
      case 1: {
        let values = message.types || (message.types = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(decodeNodeMetricType[readVarint32(bb)]);
          }
          bb.limit = outerLimit;
        } else {
          values.push(decodeNodeMetricType[readVarint32(bb)]);
        }
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeMetricsResponse {
  betweenness_centrality?: { [key: string]: FloatMetric };
}

export function encodeNodeMetricsResponse(message: NodeMetricsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeMetricsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeMetricsResponse(message: NodeMetricsResponse, bb: ByteBuffer): void {
  // optional map<string, FloatMetric> betweenness_centrality = 1;
  let map$betweenness_centrality = message.betweenness_centrality;
  if (map$betweenness_centrality !== undefined) {
    for (let key in map$betweenness_centrality) {
      let nested = popByteBuffer();
      let value = map$betweenness_centrality[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFloatMetric(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 10);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeNodeMetricsResponse(binary: Uint8Array): NodeMetricsResponse {
  return _decodeNodeMetricsResponse(wrapByteBuffer(binary));
}

function _decodeNodeMetricsResponse(bb: ByteBuffer): NodeMetricsResponse {
  let message: NodeMetricsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional map<string, FloatMetric> betweenness_centrality = 1;
      case 1: {
        let values = message.betweenness_centrality || (message.betweenness_centrality = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: FloatMetric | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFloatMetric(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: betweenness_centrality");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FloatMetric {
  value?: number;
  normalized_value?: number;
}

export function encodeFloatMetric(message: FloatMetric): Uint8Array {
  let bb = popByteBuffer();
  _encodeFloatMetric(message, bb);
  return toUint8Array(bb);
}

function _encodeFloatMetric(message: FloatMetric, bb: ByteBuffer): void {
  // optional double value = 1;
  let $value = message.value;
  if ($value !== undefined) {
    writeVarint32(bb, 9);
    writeDouble(bb, $value);
  }

  // optional double normalized_value = 2;
  let $normalized_value = message.normalized_value;
  if ($normalized_value !== undefined) {
    writeVarint32(bb, 17);
    writeDouble(bb, $normalized_value);
  }
}

export function decodeFloatMetric(binary: Uint8Array): FloatMetric {
  return _decodeFloatMetric(wrapByteBuffer(binary));
}

function _decodeFloatMetric(bb: ByteBuffer): FloatMetric {
  let message: FloatMetric = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional double value = 1;
      case 1: {
        message.value = readDouble(bb);
        break;
      }

      // optional double normalized_value = 2;
      case 2: {
        message.normalized_value = readDouble(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChanInfoRequest {
  chan_id?: Long;
}

export function encodeChanInfoRequest(message: ChanInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeChanInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeChanInfoRequest(message: ChanInfoRequest, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }
}

export function decodeChanInfoRequest(binary: Uint8Array): ChanInfoRequest {
  return _decodeChanInfoRequest(wrapByteBuffer(binary));
}

function _decodeChanInfoRequest(bb: ByteBuffer): ChanInfoRequest {
  let message: ChanInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NetworkInfoRequest {
}

export function encodeNetworkInfoRequest(message: NetworkInfoRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeNetworkInfoRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeNetworkInfoRequest(message: NetworkInfoRequest, bb: ByteBuffer): void {
}

export function decodeNetworkInfoRequest(binary: Uint8Array): NetworkInfoRequest {
  return _decodeNetworkInfoRequest(wrapByteBuffer(binary));
}

function _decodeNetworkInfoRequest(bb: ByteBuffer): NetworkInfoRequest {
  let message: NetworkInfoRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NetworkInfo {
  graph_diameter?: number;
  avg_out_degree?: number;
  max_out_degree?: number;
  num_nodes?: number;
  num_channels?: number;
  total_network_capacity?: Long;
  avg_channel_size?: number;
  min_channel_size?: Long;
  max_channel_size?: Long;
  median_channel_size_sat?: Long;
  num_zombie_chans?: Long;
}

export function encodeNetworkInfo(message: NetworkInfo): Uint8Array {
  let bb = popByteBuffer();
  _encodeNetworkInfo(message, bb);
  return toUint8Array(bb);
}

function _encodeNetworkInfo(message: NetworkInfo, bb: ByteBuffer): void {
  // optional uint32 graph_diameter = 1;
  let $graph_diameter = message.graph_diameter;
  if ($graph_diameter !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, $graph_diameter);
  }

  // optional double avg_out_degree = 2;
  let $avg_out_degree = message.avg_out_degree;
  if ($avg_out_degree !== undefined) {
    writeVarint32(bb, 17);
    writeDouble(bb, $avg_out_degree);
  }

  // optional uint32 max_out_degree = 3;
  let $max_out_degree = message.max_out_degree;
  if ($max_out_degree !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $max_out_degree);
  }

  // optional uint32 num_nodes = 4;
  let $num_nodes = message.num_nodes;
  if ($num_nodes !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $num_nodes);
  }

  // optional uint32 num_channels = 5;
  let $num_channels = message.num_channels;
  if ($num_channels !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $num_channels);
  }

  // optional int64 total_network_capacity = 6;
  let $total_network_capacity = message.total_network_capacity;
  if ($total_network_capacity !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $total_network_capacity);
  }

  // optional double avg_channel_size = 7;
  let $avg_channel_size = message.avg_channel_size;
  if ($avg_channel_size !== undefined) {
    writeVarint32(bb, 57);
    writeDouble(bb, $avg_channel_size);
  }

  // optional int64 min_channel_size = 8;
  let $min_channel_size = message.min_channel_size;
  if ($min_channel_size !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $min_channel_size);
  }

  // optional int64 max_channel_size = 9;
  let $max_channel_size = message.max_channel_size;
  if ($max_channel_size !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $max_channel_size);
  }

  // optional int64 median_channel_size_sat = 10;
  let $median_channel_size_sat = message.median_channel_size_sat;
  if ($median_channel_size_sat !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $median_channel_size_sat);
  }

  // optional uint64 num_zombie_chans = 11;
  let $num_zombie_chans = message.num_zombie_chans;
  if ($num_zombie_chans !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $num_zombie_chans);
  }
}

export function decodeNetworkInfo(binary: Uint8Array): NetworkInfo {
  return _decodeNetworkInfo(wrapByteBuffer(binary));
}

function _decodeNetworkInfo(bb: ByteBuffer): NetworkInfo {
  let message: NetworkInfo = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint32 graph_diameter = 1;
      case 1: {
        message.graph_diameter = readVarint32(bb) >>> 0;
        break;
      }

      // optional double avg_out_degree = 2;
      case 2: {
        message.avg_out_degree = readDouble(bb);
        break;
      }

      // optional uint32 max_out_degree = 3;
      case 3: {
        message.max_out_degree = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_nodes = 4;
      case 4: {
        message.num_nodes = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_channels = 5;
      case 5: {
        message.num_channels = readVarint32(bb) >>> 0;
        break;
      }

      // optional int64 total_network_capacity = 6;
      case 6: {
        message.total_network_capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional double avg_channel_size = 7;
      case 7: {
        message.avg_channel_size = readDouble(bb);
        break;
      }

      // optional int64 min_channel_size = 8;
      case 8: {
        message.min_channel_size = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 max_channel_size = 9;
      case 9: {
        message.max_channel_size = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 median_channel_size_sat = 10;
      case 10: {
        message.median_channel_size_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint64 num_zombie_chans = 11;
      case 11: {
        message.num_zombie_chans = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface StopRequest {
}

export function encodeStopRequest(message: StopRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeStopRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeStopRequest(message: StopRequest, bb: ByteBuffer): void {
}

export function decodeStopRequest(binary: Uint8Array): StopRequest {
  return _decodeStopRequest(wrapByteBuffer(binary));
}

function _decodeStopRequest(bb: ByteBuffer): StopRequest {
  let message: StopRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface StopResponse {
}

export function encodeStopResponse(message: StopResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeStopResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeStopResponse(message: StopResponse, bb: ByteBuffer): void {
}

export function decodeStopResponse(binary: Uint8Array): StopResponse {
  return _decodeStopResponse(wrapByteBuffer(binary));
}

function _decodeStopResponse(bb: ByteBuffer): StopResponse {
  let message: StopResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GraphTopologySubscription {
}

export function encodeGraphTopologySubscription(message: GraphTopologySubscription): Uint8Array {
  let bb = popByteBuffer();
  _encodeGraphTopologySubscription(message, bb);
  return toUint8Array(bb);
}

function _encodeGraphTopologySubscription(message: GraphTopologySubscription, bb: ByteBuffer): void {
}

export function decodeGraphTopologySubscription(binary: Uint8Array): GraphTopologySubscription {
  return _decodeGraphTopologySubscription(wrapByteBuffer(binary));
}

function _decodeGraphTopologySubscription(bb: ByteBuffer): GraphTopologySubscription {
  let message: GraphTopologySubscription = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface GraphTopologyUpdate {
  node_updates?: NodeUpdate[];
  channel_updates?: ChannelEdgeUpdate[];
  closed_chans?: ClosedChannelUpdate[];
}

export function encodeGraphTopologyUpdate(message: GraphTopologyUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeGraphTopologyUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeGraphTopologyUpdate(message: GraphTopologyUpdate, bb: ByteBuffer): void {
  // repeated NodeUpdate node_updates = 1;
  let array$node_updates = message.node_updates;
  if (array$node_updates !== undefined) {
    for (let value of array$node_updates) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeNodeUpdate(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated ChannelEdgeUpdate channel_updates = 2;
  let array$channel_updates = message.channel_updates;
  if (array$channel_updates !== undefined) {
    for (let value of array$channel_updates) {
      writeVarint32(bb, 18);
      let nested = popByteBuffer();
      _encodeChannelEdgeUpdate(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // repeated ClosedChannelUpdate closed_chans = 3;
  let array$closed_chans = message.closed_chans;
  if (array$closed_chans !== undefined) {
    for (let value of array$closed_chans) {
      writeVarint32(bb, 26);
      let nested = popByteBuffer();
      _encodeClosedChannelUpdate(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeGraphTopologyUpdate(binary: Uint8Array): GraphTopologyUpdate {
  return _decodeGraphTopologyUpdate(wrapByteBuffer(binary));
}

function _decodeGraphTopologyUpdate(bb: ByteBuffer): GraphTopologyUpdate {
  let message: GraphTopologyUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated NodeUpdate node_updates = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.node_updates || (message.node_updates = []);
        values.push(_decodeNodeUpdate(bb));
        bb.limit = limit;
        break;
      }

      // repeated ChannelEdgeUpdate channel_updates = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        let values = message.channel_updates || (message.channel_updates = []);
        values.push(_decodeChannelEdgeUpdate(bb));
        bb.limit = limit;
        break;
      }

      // repeated ClosedChannelUpdate closed_chans = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        let values = message.closed_chans || (message.closed_chans = []);
        values.push(_decodeClosedChannelUpdate(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface NodeUpdate {
  addresses?: string[];
  identity_key?: string;
  global_features?: Uint8Array;
  alias?: string;
  color?: string;
  node_addresses?: NodeAddress[];
  features?: { [key: number]: Feature };
}

export function encodeNodeUpdate(message: NodeUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeNodeUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeNodeUpdate(message: NodeUpdate, bb: ByteBuffer): void {
  // repeated string addresses = 1;
  let array$addresses = message.addresses;
  if (array$addresses !== undefined) {
    for (let value of array$addresses) {
      writeVarint32(bb, 10);
      writeString(bb, value);
    }
  }

  // optional string identity_key = 2;
  let $identity_key = message.identity_key;
  if ($identity_key !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $identity_key);
  }

  // optional bytes global_features = 3;
  let $global_features = message.global_features;
  if ($global_features !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $global_features.length), writeBytes(bb, $global_features);
  }

  // optional string alias = 4;
  let $alias = message.alias;
  if ($alias !== undefined) {
    writeVarint32(bb, 34);
    writeString(bb, $alias);
  }

  // optional string color = 5;
  let $color = message.color;
  if ($color !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $color);
  }

  // repeated NodeAddress node_addresses = 7;
  let array$node_addresses = message.node_addresses;
  if (array$node_addresses !== undefined) {
    for (let value of array$node_addresses) {
      writeVarint32(bb, 58);
      let nested = popByteBuffer();
      _encodeNodeAddress(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional map<uint32, Feature> features = 6;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 50);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeNodeUpdate(binary: Uint8Array): NodeUpdate {
  return _decodeNodeUpdate(wrapByteBuffer(binary));
}

function _decodeNodeUpdate(bb: ByteBuffer): NodeUpdate {
  let message: NodeUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated string addresses = 1;
      case 1: {
        let values = message.addresses || (message.addresses = []);
        values.push(readString(bb, readVarint32(bb)));
        break;
      }

      // optional string identity_key = 2;
      case 2: {
        message.identity_key = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes global_features = 3;
      case 3: {
        message.global_features = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string alias = 4;
      case 4: {
        message.alias = readString(bb, readVarint32(bb));
        break;
      }

      // optional string color = 5;
      case 5: {
        message.color = readString(bb, readVarint32(bb));
        break;
      }

      // repeated NodeAddress node_addresses = 7;
      case 7: {
        let limit = pushTemporaryLength(bb);
        let values = message.node_addresses || (message.node_addresses = []);
        values.push(_decodeNodeAddress(bb));
        bb.limit = limit;
        break;
      }

      // optional map<uint32, Feature> features = 6;
      case 6: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelEdgeUpdate {
  chan_id?: Long;
  chan_point?: ChannelPoint;
  capacity?: Long;
  routing_policy?: RoutingPolicy;
  advertising_node?: string;
  connecting_node?: string;
}

export function encodeChannelEdgeUpdate(message: ChannelEdgeUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelEdgeUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelEdgeUpdate(message: ChannelEdgeUpdate, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }

  // optional ChannelPoint chan_point = 2;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 capacity = 3;
  let $capacity = message.capacity;
  if ($capacity !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $capacity);
  }

  // optional RoutingPolicy routing_policy = 4;
  let $routing_policy = message.routing_policy;
  if ($routing_policy !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeRoutingPolicy($routing_policy, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional string advertising_node = 5;
  let $advertising_node = message.advertising_node;
  if ($advertising_node !== undefined) {
    writeVarint32(bb, 42);
    writeString(bb, $advertising_node);
  }

  // optional string connecting_node = 6;
  let $connecting_node = message.connecting_node;
  if ($connecting_node !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $connecting_node);
  }
}

export function decodeChannelEdgeUpdate(binary: Uint8Array): ChannelEdgeUpdate {
  return _decodeChannelEdgeUpdate(wrapByteBuffer(binary));
}

function _decodeChannelEdgeUpdate(bb: ByteBuffer): ChannelEdgeUpdate {
  let message: ChannelEdgeUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional ChannelPoint chan_point = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 capacity = 3;
      case 3: {
        message.capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional RoutingPolicy routing_policy = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.routing_policy = _decodeRoutingPolicy(bb);
        bb.limit = limit;
        break;
      }

      // optional string advertising_node = 5;
      case 5: {
        message.advertising_node = readString(bb, readVarint32(bb));
        break;
      }

      // optional string connecting_node = 6;
      case 6: {
        message.connecting_node = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ClosedChannelUpdate {
  chan_id?: Long;
  capacity?: Long;
  closed_height?: number;
  chan_point?: ChannelPoint;
}

export function encodeClosedChannelUpdate(message: ClosedChannelUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeClosedChannelUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeClosedChannelUpdate(message: ClosedChannelUpdate, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }

  // optional int64 capacity = 2;
  let $capacity = message.capacity;
  if ($capacity !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $capacity);
  }

  // optional uint32 closed_height = 3;
  let $closed_height = message.closed_height;
  if ($closed_height !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $closed_height);
  }

  // optional ChannelPoint chan_point = 4;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeClosedChannelUpdate(binary: Uint8Array): ClosedChannelUpdate {
  return _decodeClosedChannelUpdate(wrapByteBuffer(binary));
}

function _decodeClosedChannelUpdate(bb: ByteBuffer): ClosedChannelUpdate {
  let message: ClosedChannelUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 capacity = 2;
      case 2: {
        message.capacity = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional uint32 closed_height = 3;
      case 3: {
        message.closed_height = readVarint32(bb) >>> 0;
        break;
      }

      // optional ChannelPoint chan_point = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface HopHint {
  node_id?: string;
  chan_id?: Long;
  fee_base_msat?: number;
  fee_proportional_millionths?: number;
  cltv_expiry_delta?: number;
}

export function encodeHopHint(message: HopHint): Uint8Array {
  let bb = popByteBuffer();
  _encodeHopHint(message, bb);
  return toUint8Array(bb);
}

function _encodeHopHint(message: HopHint, bb: ByteBuffer): void {
  // optional string node_id = 1;
  let $node_id = message.node_id;
  if ($node_id !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $node_id);
  }

  // optional uint64 chan_id = 2;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $chan_id);
  }

  // optional uint32 fee_base_msat = 3;
  let $fee_base_msat = message.fee_base_msat;
  if ($fee_base_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $fee_base_msat);
  }

  // optional uint32 fee_proportional_millionths = 4;
  let $fee_proportional_millionths = message.fee_proportional_millionths;
  if ($fee_proportional_millionths !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $fee_proportional_millionths);
  }

  // optional uint32 cltv_expiry_delta = 5;
  let $cltv_expiry_delta = message.cltv_expiry_delta;
  if ($cltv_expiry_delta !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $cltv_expiry_delta);
  }
}

export function decodeHopHint(binary: Uint8Array): HopHint {
  return _decodeHopHint(wrapByteBuffer(binary));
}

function _decodeHopHint(bb: ByteBuffer): HopHint {
  let message: HopHint = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string node_id = 1;
      case 1: {
        message.node_id = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 chan_id = 2;
      case 2: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 fee_base_msat = 3;
      case 3: {
        message.fee_base_msat = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 fee_proportional_millionths = 4;
      case 4: {
        message.fee_proportional_millionths = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 cltv_expiry_delta = 5;
      case 5: {
        message.cltv_expiry_delta = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface SetID {
  set_id?: Uint8Array;
}

export function encodeSetID(message: SetID): Uint8Array {
  let bb = popByteBuffer();
  _encodeSetID(message, bb);
  return toUint8Array(bb);
}

function _encodeSetID(message: SetID, bb: ByteBuffer): void {
  // optional bytes set_id = 1;
  let $set_id = message.set_id;
  if ($set_id !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $set_id.length), writeBytes(bb, $set_id);
  }
}

export function decodeSetID(binary: Uint8Array): SetID {
  return _decodeSetID(wrapByteBuffer(binary));
}

function _decodeSetID(bb: ByteBuffer): SetID {
  let message: SetID = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes set_id = 1;
      case 1: {
        message.set_id = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RouteHint {
  hop_hints?: HopHint[];
}

export function encodeRouteHint(message: RouteHint): Uint8Array {
  let bb = popByteBuffer();
  _encodeRouteHint(message, bb);
  return toUint8Array(bb);
}

function _encodeRouteHint(message: RouteHint, bb: ByteBuffer): void {
  // repeated HopHint hop_hints = 1;
  let array$hop_hints = message.hop_hints;
  if (array$hop_hints !== undefined) {
    for (let value of array$hop_hints) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeHopHint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeRouteHint(binary: Uint8Array): RouteHint {
  return _decodeRouteHint(wrapByteBuffer(binary));
}

function _decodeRouteHint(bb: ByteBuffer): RouteHint {
  let message: RouteHint = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated HopHint hop_hints = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.hop_hints || (message.hop_hints = []);
        values.push(_decodeHopHint(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BlindedPaymentPath {
  blinded_path?: BlindedPath;
  base_fee_msat?: Long;
  proportional_fee_msat?: Long;
  total_cltv_delta?: number;
  htlc_min_msat?: Long;
  htlc_max_msat?: Long;
  features?: FeatureBit[];
}

export function encodeBlindedPaymentPath(message: BlindedPaymentPath): Uint8Array {
  let bb = popByteBuffer();
  _encodeBlindedPaymentPath(message, bb);
  return toUint8Array(bb);
}

function _encodeBlindedPaymentPath(message: BlindedPaymentPath, bb: ByteBuffer): void {
  // optional BlindedPath blinded_path = 1;
  let $blinded_path = message.blinded_path;
  if ($blinded_path !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeBlindedPath($blinded_path, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint64 base_fee_msat = 2;
  let $base_fee_msat = message.base_fee_msat;
  if ($base_fee_msat !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $base_fee_msat);
  }

  // optional uint64 proportional_fee_msat = 3;
  let $proportional_fee_msat = message.proportional_fee_msat;
  if ($proportional_fee_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $proportional_fee_msat);
  }

  // optional uint32 total_cltv_delta = 4;
  let $total_cltv_delta = message.total_cltv_delta;
  if ($total_cltv_delta !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $total_cltv_delta);
  }

  // optional uint64 htlc_min_msat = 5;
  let $htlc_min_msat = message.htlc_min_msat;
  if ($htlc_min_msat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $htlc_min_msat);
  }

  // optional uint64 htlc_max_msat = 6;
  let $htlc_max_msat = message.htlc_max_msat;
  if ($htlc_max_msat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $htlc_max_msat);
  }

  // repeated FeatureBit features = 7;
  let array$features = message.features;
  if (array$features !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$features) {
      writeVarint32(packed, encodeFeatureBit[value]);
    }
    writeVarint32(bb, 58);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }
}

export function decodeBlindedPaymentPath(binary: Uint8Array): BlindedPaymentPath {
  return _decodeBlindedPaymentPath(wrapByteBuffer(binary));
}

function _decodeBlindedPaymentPath(bb: ByteBuffer): BlindedPaymentPath {
  let message: BlindedPaymentPath = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional BlindedPath blinded_path = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.blinded_path = _decodeBlindedPath(bb);
        bb.limit = limit;
        break;
      }

      // optional uint64 base_fee_msat = 2;
      case 2: {
        message.base_fee_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 proportional_fee_msat = 3;
      case 3: {
        message.proportional_fee_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 total_cltv_delta = 4;
      case 4: {
        message.total_cltv_delta = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 htlc_min_msat = 5;
      case 5: {
        message.htlc_min_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 htlc_max_msat = 6;
      case 6: {
        message.htlc_max_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // repeated FeatureBit features = 7;
      case 7: {
        let values = message.features || (message.features = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(decodeFeatureBit[readVarint32(bb)]);
          }
          bb.limit = outerLimit;
        } else {
          values.push(decodeFeatureBit[readVarint32(bb)]);
        }
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BlindedPath {
  introduction_node?: Uint8Array;
  blinding_point?: Uint8Array;
  blinded_hops?: BlindedHop[];
}

export function encodeBlindedPath(message: BlindedPath): Uint8Array {
  let bb = popByteBuffer();
  _encodeBlindedPath(message, bb);
  return toUint8Array(bb);
}

function _encodeBlindedPath(message: BlindedPath, bb: ByteBuffer): void {
  // optional bytes introduction_node = 1;
  let $introduction_node = message.introduction_node;
  if ($introduction_node !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $introduction_node.length), writeBytes(bb, $introduction_node);
  }

  // optional bytes blinding_point = 2;
  let $blinding_point = message.blinding_point;
  if ($blinding_point !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $blinding_point.length), writeBytes(bb, $blinding_point);
  }

  // repeated BlindedHop blinded_hops = 3;
  let array$blinded_hops = message.blinded_hops;
  if (array$blinded_hops !== undefined) {
    for (let value of array$blinded_hops) {
      writeVarint32(bb, 26);
      let nested = popByteBuffer();
      _encodeBlindedHop(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeBlindedPath(binary: Uint8Array): BlindedPath {
  return _decodeBlindedPath(wrapByteBuffer(binary));
}

function _decodeBlindedPath(bb: ByteBuffer): BlindedPath {
  let message: BlindedPath = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes introduction_node = 1;
      case 1: {
        message.introduction_node = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes blinding_point = 2;
      case 2: {
        message.blinding_point = readBytes(bb, readVarint32(bb));
        break;
      }

      // repeated BlindedHop blinded_hops = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        let values = message.blinded_hops || (message.blinded_hops = []);
        values.push(_decodeBlindedHop(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BlindedHop {
  blinded_node?: Uint8Array;
  encrypted_data?: Uint8Array;
}

export function encodeBlindedHop(message: BlindedHop): Uint8Array {
  let bb = popByteBuffer();
  _encodeBlindedHop(message, bb);
  return toUint8Array(bb);
}

function _encodeBlindedHop(message: BlindedHop, bb: ByteBuffer): void {
  // optional bytes blinded_node = 1;
  let $blinded_node = message.blinded_node;
  if ($blinded_node !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $blinded_node.length), writeBytes(bb, $blinded_node);
  }

  // optional bytes encrypted_data = 2;
  let $encrypted_data = message.encrypted_data;
  if ($encrypted_data !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $encrypted_data.length), writeBytes(bb, $encrypted_data);
  }
}

export function decodeBlindedHop(binary: Uint8Array): BlindedHop {
  return _decodeBlindedHop(wrapByteBuffer(binary));
}

function _decodeBlindedHop(bb: ByteBuffer): BlindedHop {
  let message: BlindedHop = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes blinded_node = 1;
      case 1: {
        message.blinded_node = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes encrypted_data = 2;
      case 2: {
        message.encrypted_data = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AMPInvoiceState {
  state?: InvoiceHTLCState;
  settle_index?: Long;
  settle_time?: Long;
  amt_paid_msat?: Long;
}

export function encodeAMPInvoiceState(message: AMPInvoiceState): Uint8Array {
  let bb = popByteBuffer();
  _encodeAMPInvoiceState(message, bb);
  return toUint8Array(bb);
}

function _encodeAMPInvoiceState(message: AMPInvoiceState, bb: ByteBuffer): void {
  // optional InvoiceHTLCState state = 1;
  let $state = message.state;
  if ($state !== undefined) {
    writeVarint32(bb, 8);
    writeVarint32(bb, encodeInvoiceHTLCState[$state]);
  }

  // optional uint64 settle_index = 2;
  let $settle_index = message.settle_index;
  if ($settle_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $settle_index);
  }

  // optional int64 settle_time = 3;
  let $settle_time = message.settle_time;
  if ($settle_time !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $settle_time);
  }

  // optional int64 amt_paid_msat = 5;
  let $amt_paid_msat = message.amt_paid_msat;
  if ($amt_paid_msat !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $amt_paid_msat);
  }
}

export function decodeAMPInvoiceState(binary: Uint8Array): AMPInvoiceState {
  return _decodeAMPInvoiceState(wrapByteBuffer(binary));
}

function _decodeAMPInvoiceState(bb: ByteBuffer): AMPInvoiceState {
  let message: AMPInvoiceState = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional InvoiceHTLCState state = 1;
      case 1: {
        message.state = decodeInvoiceHTLCState[readVarint32(bb)];
        break;
      }

      // optional uint64 settle_index = 2;
      case 2: {
        message.settle_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 settle_time = 3;
      case 3: {
        message.settle_time = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_paid_msat = 5;
      case 5: {
        message.amt_paid_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Invoice {
  memo?: string;
  2?: reserved;
  r_preimage?: Uint8Array;
  r_hash?: Uint8Array;
  value?: Long;
  value_msat?: Long;
  settled?: boolean;
  creation_date?: Long;
  settle_date?: Long;
  payment_request?: string;
  description_hash?: Uint8Array;
  expiry?: Long;
  fallback_addr?: string;
  cltv_expiry?: Long;
  route_hints?: RouteHint[];
  private?: boolean;
  add_index?: Long;
  settle_index?: Long;
  amt_paid?: Long;
  amt_paid_sat?: Long;
  amt_paid_msat?: Long;
  state?: InvoiceState;
  htlcs?: InvoiceHTLC[];
  features?: { [key: number]: Feature };
  is_keysend?: boolean;
  payment_addr?: Uint8Array;
  is_amp?: boolean;
  amp_invoice_state?: { [key: string]: AMPInvoiceState };
}

export function encodeInvoice(message: Invoice): Uint8Array {
  let bb = popByteBuffer();
  _encodeInvoice(message, bb);
  return toUint8Array(bb);
}

function _encodeInvoice(message: Invoice, bb: ByteBuffer): void {
  // optional string memo = 1;
  let $memo = message.memo;
  if ($memo !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $memo);
  }

  // optional reserved 2 = 0;
  let $2 = message.2;
  if ($2 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($2, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes r_preimage = 3;
  let $r_preimage = message.r_preimage;
  if ($r_preimage !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $r_preimage.length), writeBytes(bb, $r_preimage);
  }

  // optional bytes r_hash = 4;
  let $r_hash = message.r_hash;
  if ($r_hash !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $r_hash.length), writeBytes(bb, $r_hash);
  }

  // optional int64 value = 5;
  let $value = message.value;
  if ($value !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $value);
  }

  // optional int64 value_msat = 23;
  let $value_msat = message.value_msat;
  if ($value_msat !== undefined) {
    writeVarint32(bb, 184);
    writeVarint64(bb, $value_msat);
  }

  // optional bool settled = 6;
  let $settled = message.settled;
  if ($settled !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $settled ? 1 : 0);
  }

  // optional int64 creation_date = 7;
  let $creation_date = message.creation_date;
  if ($creation_date !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $creation_date);
  }

  // optional int64 settle_date = 8;
  let $settle_date = message.settle_date;
  if ($settle_date !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $settle_date);
  }

  // optional string payment_request = 9;
  let $payment_request = message.payment_request;
  if ($payment_request !== undefined) {
    writeVarint32(bb, 74);
    writeString(bb, $payment_request);
  }

  // optional bytes description_hash = 10;
  let $description_hash = message.description_hash;
  if ($description_hash !== undefined) {
    writeVarint32(bb, 82);
    writeVarint32(bb, $description_hash.length), writeBytes(bb, $description_hash);
  }

  // optional int64 expiry = 11;
  let $expiry = message.expiry;
  if ($expiry !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $expiry);
  }

  // optional string fallback_addr = 12;
  let $fallback_addr = message.fallback_addr;
  if ($fallback_addr !== undefined) {
    writeVarint32(bb, 98);
    writeString(bb, $fallback_addr);
  }

  // optional uint64 cltv_expiry = 13;
  let $cltv_expiry = message.cltv_expiry;
  if ($cltv_expiry !== undefined) {
    writeVarint32(bb, 104);
    writeVarint64(bb, $cltv_expiry);
  }

  // repeated RouteHint route_hints = 14;
  let array$route_hints = message.route_hints;
  if (array$route_hints !== undefined) {
    for (let value of array$route_hints) {
      writeVarint32(bb, 114);
      let nested = popByteBuffer();
      _encodeRouteHint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bool private = 15;
  let $private = message.private;
  if ($private !== undefined) {
    writeVarint32(bb, 120);
    writeByte(bb, $private ? 1 : 0);
  }

  // optional uint64 add_index = 16;
  let $add_index = message.add_index;
  if ($add_index !== undefined) {
    writeVarint32(bb, 128);
    writeVarint64(bb, $add_index);
  }

  // optional uint64 settle_index = 17;
  let $settle_index = message.settle_index;
  if ($settle_index !== undefined) {
    writeVarint32(bb, 136);
    writeVarint64(bb, $settle_index);
  }

  // optional int64 amt_paid = 18;
  let $amt_paid = message.amt_paid;
  if ($amt_paid !== undefined) {
    writeVarint32(bb, 144);
    writeVarint64(bb, $amt_paid);
  }

  // optional int64 amt_paid_sat = 19;
  let $amt_paid_sat = message.amt_paid_sat;
  if ($amt_paid_sat !== undefined) {
    writeVarint32(bb, 152);
    writeVarint64(bb, $amt_paid_sat);
  }

  // optional int64 amt_paid_msat = 20;
  let $amt_paid_msat = message.amt_paid_msat;
  if ($amt_paid_msat !== undefined) {
    writeVarint32(bb, 160);
    writeVarint64(bb, $amt_paid_msat);
  }

  // optional InvoiceState state = 21;
  let $state = message.state;
  if ($state !== undefined) {
    writeVarint32(bb, 170);
    let nested = popByteBuffer();
    _encodeInvoiceState($state, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // repeated InvoiceHTLC htlcs = 22;
  let array$htlcs = message.htlcs;
  if (array$htlcs !== undefined) {
    for (let value of array$htlcs) {
      writeVarint32(bb, 178);
      let nested = popByteBuffer();
      _encodeInvoiceHTLC(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional map<uint32, Feature> features = 24;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 194);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bool is_keysend = 25;
  let $is_keysend = message.is_keysend;
  if ($is_keysend !== undefined) {
    writeVarint32(bb, 200);
    writeByte(bb, $is_keysend ? 1 : 0);
  }

  // optional bytes payment_addr = 26;
  let $payment_addr = message.payment_addr;
  if ($payment_addr !== undefined) {
    writeVarint32(bb, 210);
    writeVarint32(bb, $payment_addr.length), writeBytes(bb, $payment_addr);
  }

  // optional bool is_amp = 27;
  let $is_amp = message.is_amp;
  if ($is_amp !== undefined) {
    writeVarint32(bb, 216);
    writeByte(bb, $is_amp ? 1 : 0);
  }

  // optional map<string, AMPInvoiceState> amp_invoice_state = 28;
  let map$amp_invoice_state = message.amp_invoice_state;
  if (map$amp_invoice_state !== undefined) {
    for (let key in map$amp_invoice_state) {
      let nested = popByteBuffer();
      let value = map$amp_invoice_state[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeAMPInvoiceState(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 226);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeInvoice(binary: Uint8Array): Invoice {
  return _decodeInvoice(wrapByteBuffer(binary));
}

function _decodeInvoice(bb: ByteBuffer): Invoice {
  let message: Invoice = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string memo = 1;
      case 1: {
        message.memo = readString(bb, readVarint32(bb));
        break;
      }

      // optional reserved 2 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.2 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes r_preimage = 3;
      case 3: {
        message.r_preimage = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes r_hash = 4;
      case 4: {
        message.r_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int64 value = 5;
      case 5: {
        message.value = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 value_msat = 23;
      case 23: {
        message.value_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional bool settled = 6;
      case 6: {
        message.settled = !!readByte(bb);
        break;
      }

      // optional int64 creation_date = 7;
      case 7: {
        message.creation_date = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 settle_date = 8;
      case 8: {
        message.settle_date = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string payment_request = 9;
      case 9: {
        message.payment_request = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes description_hash = 10;
      case 10: {
        message.description_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int64 expiry = 11;
      case 11: {
        message.expiry = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string fallback_addr = 12;
      case 12: {
        message.fallback_addr = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 cltv_expiry = 13;
      case 13: {
        message.cltv_expiry = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // repeated RouteHint route_hints = 14;
      case 14: {
        let limit = pushTemporaryLength(bb);
        let values = message.route_hints || (message.route_hints = []);
        values.push(_decodeRouteHint(bb));
        bb.limit = limit;
        break;
      }

      // optional bool private = 15;
      case 15: {
        message.private = !!readByte(bb);
        break;
      }

      // optional uint64 add_index = 16;
      case 16: {
        message.add_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 settle_index = 17;
      case 17: {
        message.settle_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int64 amt_paid = 18;
      case 18: {
        message.amt_paid = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_paid_sat = 19;
      case 19: {
        message.amt_paid_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 amt_paid_msat = 20;
      case 20: {
        message.amt_paid_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional InvoiceState state = 21;
      case 21: {
        let limit = pushTemporaryLength(bb);
        message.state = _decodeInvoiceState(bb);
        bb.limit = limit;
        break;
      }

      // repeated InvoiceHTLC htlcs = 22;
      case 22: {
        let limit = pushTemporaryLength(bb);
        let values = message.htlcs || (message.htlcs = []);
        values.push(_decodeInvoiceHTLC(bb));
        bb.limit = limit;
        break;
      }

      // optional map<uint32, Feature> features = 24;
      case 24: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional bool is_keysend = 25;
      case 25: {
        message.is_keysend = !!readByte(bb);
        break;
      }

      // optional bytes payment_addr = 26;
      case 26: {
        message.payment_addr = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool is_amp = 27;
      case 27: {
        message.is_amp = !!readByte(bb);
        break;
      }

      // optional map<string, AMPInvoiceState> amp_invoice_state = 28;
      case 28: {
        let values = message.amp_invoice_state || (message.amp_invoice_state = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: AMPInvoiceState | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeAMPInvoiceState(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: amp_invoice_state");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface InvoiceHTLC {
  chan_id?: Long;
  htlc_index?: Long;
  amt_msat?: Long;
  accept_height?: number;
  accept_time?: Long;
  resolve_time?: Long;
  expiry_height?: number;
  state?: InvoiceHTLCState;
  custom_records?: { [key: string]: Uint8Array };
  mpp_total_amt_msat?: Long;
  amp?: AMP;
}

export function encodeInvoiceHTLC(message: InvoiceHTLC): Uint8Array {
  let bb = popByteBuffer();
  _encodeInvoiceHTLC(message, bb);
  return toUint8Array(bb);
}

function _encodeInvoiceHTLC(message: InvoiceHTLC, bb: ByteBuffer): void {
  // optional uint64 chan_id = 1;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $chan_id);
  }

  // optional uint64 htlc_index = 2;
  let $htlc_index = message.htlc_index;
  if ($htlc_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $htlc_index);
  }

  // optional uint64 amt_msat = 3;
  let $amt_msat = message.amt_msat;
  if ($amt_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $amt_msat);
  }

  // optional int32 accept_height = 4;
  let $accept_height = message.accept_height;
  if ($accept_height !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, intToLong($accept_height));
  }

  // optional int64 accept_time = 5;
  let $accept_time = message.accept_time;
  if ($accept_time !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $accept_time);
  }

  // optional int64 resolve_time = 6;
  let $resolve_time = message.resolve_time;
  if ($resolve_time !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $resolve_time);
  }

  // optional int32 expiry_height = 7;
  let $expiry_height = message.expiry_height;
  if ($expiry_height !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, intToLong($expiry_height));
  }

  // optional InvoiceHTLCState state = 8;
  let $state = message.state;
  if ($state !== undefined) {
    writeVarint32(bb, 64);
    writeVarint32(bb, encodeInvoiceHTLCState[$state]);
  }

  // optional map<uint64, bytes> custom_records = 9;
  let map$custom_records = message.custom_records;
  if (map$custom_records !== undefined) {
    for (let key in map$custom_records) {
      let nested = popByteBuffer();
      let value = map$custom_records[key];
      writeVarint32(nested, 8);
      writeVarint64(nested, stringToLong(key));
      writeVarint32(nested, 18);
      writeVarint32(nested, value.length), writeBytes(nested, value);
      writeVarint32(bb, 74);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 mpp_total_amt_msat = 10;
  let $mpp_total_amt_msat = message.mpp_total_amt_msat;
  if ($mpp_total_amt_msat !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $mpp_total_amt_msat);
  }

  // optional AMP amp = 11;
  let $amp = message.amp;
  if ($amp !== undefined) {
    writeVarint32(bb, 90);
    let nested = popByteBuffer();
    _encodeAMP($amp, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeInvoiceHTLC(binary: Uint8Array): InvoiceHTLC {
  return _decodeInvoiceHTLC(wrapByteBuffer(binary));
}

function _decodeInvoiceHTLC(bb: ByteBuffer): InvoiceHTLC {
  let message: InvoiceHTLC = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 1;
      case 1: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 htlc_index = 2;
      case 2: {
        message.htlc_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 amt_msat = 3;
      case 3: {
        message.amt_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional int32 accept_height = 4;
      case 4: {
        message.accept_height = readVarint32(bb);
        break;
      }

      // optional int64 accept_time = 5;
      case 5: {
        message.accept_time = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 resolve_time = 6;
      case 6: {
        message.resolve_time = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int32 expiry_height = 7;
      case 7: {
        message.expiry_height = readVarint32(bb);
        break;
      }

      // optional InvoiceHTLCState state = 8;
      case 8: {
        message.state = decodeInvoiceHTLCState[readVarint32(bb)];
        break;
      }

      // optional map<uint64, bytes> custom_records = 9;
      case 9: {
        let values = message.custom_records || (message.custom_records = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: Long | undefined;
        let value: Uint8Array | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint64(bb, /* unsigned */ true);
              break;
            }
            case 2: {
              value = readBytes(bb, readVarint32(bb));
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: custom_records");
        values[longToString(key)] = value;
        bb.limit = outerLimit;
        break;
      }

      // optional uint64 mpp_total_amt_msat = 10;
      case 10: {
        message.mpp_total_amt_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional AMP amp = 11;
      case 11: {
        let limit = pushTemporaryLength(bb);
        message.amp = _decodeAMP(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AMP {
  root_share?: Uint8Array;
  set_id?: Uint8Array;
  child_index?: number;
  hash?: Uint8Array;
  preimage?: Uint8Array;
}

export function encodeAMP(message: AMP): Uint8Array {
  let bb = popByteBuffer();
  _encodeAMP(message, bb);
  return toUint8Array(bb);
}

function _encodeAMP(message: AMP, bb: ByteBuffer): void {
  // optional bytes root_share = 1;
  let $root_share = message.root_share;
  if ($root_share !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $root_share.length), writeBytes(bb, $root_share);
  }

  // optional bytes set_id = 2;
  let $set_id = message.set_id;
  if ($set_id !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $set_id.length), writeBytes(bb, $set_id);
  }

  // optional uint32 child_index = 3;
  let $child_index = message.child_index;
  if ($child_index !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $child_index);
  }

  // optional bytes hash = 4;
  let $hash = message.hash;
  if ($hash !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $hash.length), writeBytes(bb, $hash);
  }

  // optional bytes preimage = 5;
  let $preimage = message.preimage;
  if ($preimage !== undefined) {
    writeVarint32(bb, 42);
    writeVarint32(bb, $preimage.length), writeBytes(bb, $preimage);
  }
}

export function decodeAMP(binary: Uint8Array): AMP {
  return _decodeAMP(wrapByteBuffer(binary));
}

function _decodeAMP(bb: ByteBuffer): AMP {
  let message: AMP = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes root_share = 1;
      case 1: {
        message.root_share = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes set_id = 2;
      case 2: {
        message.set_id = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 child_index = 3;
      case 3: {
        message.child_index = readVarint32(bb) >>> 0;
        break;
      }

      // optional bytes hash = 4;
      case 4: {
        message.hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes preimage = 5;
      case 5: {
        message.preimage = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AddInvoiceResponse {
  r_hash?: Uint8Array;
  payment_request?: string;
  add_index?: Long;
  payment_addr?: Uint8Array;
}

export function encodeAddInvoiceResponse(message: AddInvoiceResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeAddInvoiceResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeAddInvoiceResponse(message: AddInvoiceResponse, bb: ByteBuffer): void {
  // optional bytes r_hash = 1;
  let $r_hash = message.r_hash;
  if ($r_hash !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $r_hash.length), writeBytes(bb, $r_hash);
  }

  // optional string payment_request = 2;
  let $payment_request = message.payment_request;
  if ($payment_request !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $payment_request);
  }

  // optional uint64 add_index = 16;
  let $add_index = message.add_index;
  if ($add_index !== undefined) {
    writeVarint32(bb, 128);
    writeVarint64(bb, $add_index);
  }

  // optional bytes payment_addr = 17;
  let $payment_addr = message.payment_addr;
  if ($payment_addr !== undefined) {
    writeVarint32(bb, 138);
    writeVarint32(bb, $payment_addr.length), writeBytes(bb, $payment_addr);
  }
}

export function decodeAddInvoiceResponse(binary: Uint8Array): AddInvoiceResponse {
  return _decodeAddInvoiceResponse(wrapByteBuffer(binary));
}

function _decodeAddInvoiceResponse(bb: ByteBuffer): AddInvoiceResponse {
  let message: AddInvoiceResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes r_hash = 1;
      case 1: {
        message.r_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string payment_request = 2;
      case 2: {
        message.payment_request = readString(bb, readVarint32(bb));
        break;
      }

      // optional uint64 add_index = 16;
      case 16: {
        message.add_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes payment_addr = 17;
      case 17: {
        message.payment_addr = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PaymentHash {
  r_hash_str?: string;
  r_hash?: Uint8Array;
}

export function encodePaymentHash(message: PaymentHash): Uint8Array {
  let bb = popByteBuffer();
  _encodePaymentHash(message, bb);
  return toUint8Array(bb);
}

function _encodePaymentHash(message: PaymentHash, bb: ByteBuffer): void {
  // optional string r_hash_str = 1;
  let $r_hash_str = message.r_hash_str;
  if ($r_hash_str !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $r_hash_str);
  }

  // optional bytes r_hash = 2;
  let $r_hash = message.r_hash;
  if ($r_hash !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $r_hash.length), writeBytes(bb, $r_hash);
  }
}

export function decodePaymentHash(binary: Uint8Array): PaymentHash {
  return _decodePaymentHash(wrapByteBuffer(binary));
}

function _decodePaymentHash(bb: ByteBuffer): PaymentHash {
  let message: PaymentHash = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string r_hash_str = 1;
      case 1: {
        message.r_hash_str = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes r_hash = 2;
      case 2: {
        message.r_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListInvoiceRequest {
  pending_only?: boolean;
  index_offset?: Long;
  num_max_invoices?: Long;
  reversed?: boolean;
  creation_date_start?: Long;
  creation_date_end?: Long;
}

export function encodeListInvoiceRequest(message: ListInvoiceRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListInvoiceRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListInvoiceRequest(message: ListInvoiceRequest, bb: ByteBuffer): void {
  // optional bool pending_only = 1;
  let $pending_only = message.pending_only;
  if ($pending_only !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $pending_only ? 1 : 0);
  }

  // optional uint64 index_offset = 4;
  let $index_offset = message.index_offset;
  if ($index_offset !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $index_offset);
  }

  // optional uint64 num_max_invoices = 5;
  let $num_max_invoices = message.num_max_invoices;
  if ($num_max_invoices !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $num_max_invoices);
  }

  // optional bool reversed = 6;
  let $reversed = message.reversed;
  if ($reversed !== undefined) {
    writeVarint32(bb, 48);
    writeByte(bb, $reversed ? 1 : 0);
  }

  // optional uint64 creation_date_start = 7;
  let $creation_date_start = message.creation_date_start;
  if ($creation_date_start !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $creation_date_start);
  }

  // optional uint64 creation_date_end = 8;
  let $creation_date_end = message.creation_date_end;
  if ($creation_date_end !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $creation_date_end);
  }
}

export function decodeListInvoiceRequest(binary: Uint8Array): ListInvoiceRequest {
  return _decodeListInvoiceRequest(wrapByteBuffer(binary));
}

function _decodeListInvoiceRequest(bb: ByteBuffer): ListInvoiceRequest {
  let message: ListInvoiceRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool pending_only = 1;
      case 1: {
        message.pending_only = !!readByte(bb);
        break;
      }

      // optional uint64 index_offset = 4;
      case 4: {
        message.index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 num_max_invoices = 5;
      case 5: {
        message.num_max_invoices = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool reversed = 6;
      case 6: {
        message.reversed = !!readByte(bb);
        break;
      }

      // optional uint64 creation_date_start = 7;
      case 7: {
        message.creation_date_start = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 creation_date_end = 8;
      case 8: {
        message.creation_date_end = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListInvoiceResponse {
  invoices?: Invoice[];
  last_index_offset?: Long;
  first_index_offset?: Long;
}

export function encodeListInvoiceResponse(message: ListInvoiceResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListInvoiceResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListInvoiceResponse(message: ListInvoiceResponse, bb: ByteBuffer): void {
  // repeated Invoice invoices = 1;
  let array$invoices = message.invoices;
  if (array$invoices !== undefined) {
    for (let value of array$invoices) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeInvoice(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 last_index_offset = 2;
  let $last_index_offset = message.last_index_offset;
  if ($last_index_offset !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $last_index_offset);
  }

  // optional uint64 first_index_offset = 3;
  let $first_index_offset = message.first_index_offset;
  if ($first_index_offset !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $first_index_offset);
  }
}

export function decodeListInvoiceResponse(binary: Uint8Array): ListInvoiceResponse {
  return _decodeListInvoiceResponse(wrapByteBuffer(binary));
}

function _decodeListInvoiceResponse(bb: ByteBuffer): ListInvoiceResponse {
  let message: ListInvoiceResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Invoice invoices = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.invoices || (message.invoices = []);
        values.push(_decodeInvoice(bb));
        bb.limit = limit;
        break;
      }

      // optional uint64 last_index_offset = 2;
      case 2: {
        message.last_index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 first_index_offset = 3;
      case 3: {
        message.first_index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface InvoiceSubscription {
  add_index?: Long;
  settle_index?: Long;
}

export function encodeInvoiceSubscription(message: InvoiceSubscription): Uint8Array {
  let bb = popByteBuffer();
  _encodeInvoiceSubscription(message, bb);
  return toUint8Array(bb);
}

function _encodeInvoiceSubscription(message: InvoiceSubscription, bb: ByteBuffer): void {
  // optional uint64 add_index = 1;
  let $add_index = message.add_index;
  if ($add_index !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $add_index);
  }

  // optional uint64 settle_index = 2;
  let $settle_index = message.settle_index;
  if ($settle_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $settle_index);
  }
}

export function decodeInvoiceSubscription(binary: Uint8Array): InvoiceSubscription {
  return _decodeInvoiceSubscription(wrapByteBuffer(binary));
}

function _decodeInvoiceSubscription(bb: ByteBuffer): InvoiceSubscription {
  let message: InvoiceSubscription = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 add_index = 1;
      case 1: {
        message.add_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 settle_index = 2;
      case 2: {
        message.settle_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Payment {
  payment_hash?: string;
  value?: Long;
  creation_date?: Long;
  4?: reserved;
  fee?: Long;
  payment_preimage?: string;
  value_sat?: Long;
  value_msat?: Long;
  payment_request?: string;
  status?: PaymentStatus;
  fee_sat?: Long;
  fee_msat?: Long;
  creation_time_ns?: Long;
  htlcs?: HTLCAttempt[];
  payment_index?: Long;
  failure_reason?: PaymentFailureReason;
}

export function encodePayment(message: Payment): Uint8Array {
  let bb = popByteBuffer();
  _encodePayment(message, bb);
  return toUint8Array(bb);
}

function _encodePayment(message: Payment, bb: ByteBuffer): void {
  // optional string payment_hash = 1;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $payment_hash);
  }

  // optional int64 value = 2;
  let $value = message.value;
  if ($value !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $value);
  }

  // optional int64 creation_date = 3;
  let $creation_date = message.creation_date;
  if ($creation_date !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $creation_date);
  }

  // optional reserved 4 = 0;
  let $4 = message.4;
  if ($4 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($4, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 fee = 5;
  let $fee = message.fee;
  if ($fee !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $fee);
  }

  // optional string payment_preimage = 6;
  let $payment_preimage = message.payment_preimage;
  if ($payment_preimage !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $payment_preimage);
  }

  // optional int64 value_sat = 7;
  let $value_sat = message.value_sat;
  if ($value_sat !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $value_sat);
  }

  // optional int64 value_msat = 8;
  let $value_msat = message.value_msat;
  if ($value_msat !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $value_msat);
  }

  // optional string payment_request = 9;
  let $payment_request = message.payment_request;
  if ($payment_request !== undefined) {
    writeVarint32(bb, 74);
    writeString(bb, $payment_request);
  }

  // optional PaymentStatus status = 10;
  let $status = message.status;
  if ($status !== undefined) {
    writeVarint32(bb, 82);
    let nested = popByteBuffer();
    _encodePaymentStatus($status, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 fee_sat = 11;
  let $fee_sat = message.fee_sat;
  if ($fee_sat !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $fee_sat);
  }

  // optional int64 fee_msat = 12;
  let $fee_msat = message.fee_msat;
  if ($fee_msat !== undefined) {
    writeVarint32(bb, 96);
    writeVarint64(bb, $fee_msat);
  }

  // optional int64 creation_time_ns = 13;
  let $creation_time_ns = message.creation_time_ns;
  if ($creation_time_ns !== undefined) {
    writeVarint32(bb, 104);
    writeVarint64(bb, $creation_time_ns);
  }

  // repeated HTLCAttempt htlcs = 14;
  let array$htlcs = message.htlcs;
  if (array$htlcs !== undefined) {
    for (let value of array$htlcs) {
      writeVarint32(bb, 114);
      let nested = popByteBuffer();
      _encodeHTLCAttempt(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 payment_index = 15;
  let $payment_index = message.payment_index;
  if ($payment_index !== undefined) {
    writeVarint32(bb, 120);
    writeVarint64(bb, $payment_index);
  }

  // optional PaymentFailureReason failure_reason = 16;
  let $failure_reason = message.failure_reason;
  if ($failure_reason !== undefined) {
    writeVarint32(bb, 128);
    writeVarint32(bb, encodePaymentFailureReason[$failure_reason]);
  }
}

export function decodePayment(binary: Uint8Array): Payment {
  return _decodePayment(wrapByteBuffer(binary));
}

function _decodePayment(bb: ByteBuffer): Payment {
  let message: Payment = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string payment_hash = 1;
      case 1: {
        message.payment_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 value = 2;
      case 2: {
        message.value = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 creation_date = 3;
      case 3: {
        message.creation_date = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional reserved 4 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.4 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 fee = 5;
      case 5: {
        message.fee = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string payment_preimage = 6;
      case 6: {
        message.payment_preimage = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 value_sat = 7;
      case 7: {
        message.value_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 value_msat = 8;
      case 8: {
        message.value_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string payment_request = 9;
      case 9: {
        message.payment_request = readString(bb, readVarint32(bb));
        break;
      }

      // optional PaymentStatus status = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        message.status = _decodePaymentStatus(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 fee_sat = 11;
      case 11: {
        message.fee_sat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_msat = 12;
      case 12: {
        message.fee_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 creation_time_ns = 13;
      case 13: {
        message.creation_time_ns = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated HTLCAttempt htlcs = 14;
      case 14: {
        let limit = pushTemporaryLength(bb);
        let values = message.htlcs || (message.htlcs = []);
        values.push(_decodeHTLCAttempt(bb));
        bb.limit = limit;
        break;
      }

      // optional uint64 payment_index = 15;
      case 15: {
        message.payment_index = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional PaymentFailureReason failure_reason = 16;
      case 16: {
        message.failure_reason = decodePaymentFailureReason[readVarint32(bb)];
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface HTLCAttempt {
  attempt_id?: Long;
  status?: HTLCStatus;
  route?: Route;
  attempt_time_ns?: Long;
  resolve_time_ns?: Long;
  failure?: Failure;
  preimage?: Uint8Array;
}

export function encodeHTLCAttempt(message: HTLCAttempt): Uint8Array {
  let bb = popByteBuffer();
  _encodeHTLCAttempt(message, bb);
  return toUint8Array(bb);
}

function _encodeHTLCAttempt(message: HTLCAttempt, bb: ByteBuffer): void {
  // optional uint64 attempt_id = 7;
  let $attempt_id = message.attempt_id;
  if ($attempt_id !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $attempt_id);
  }

  // optional HTLCStatus status = 1;
  let $status = message.status;
  if ($status !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeHTLCStatus($status, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional Route route = 2;
  let $route = message.route;
  if ($route !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeRoute($route, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 attempt_time_ns = 3;
  let $attempt_time_ns = message.attempt_time_ns;
  if ($attempt_time_ns !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $attempt_time_ns);
  }

  // optional int64 resolve_time_ns = 4;
  let $resolve_time_ns = message.resolve_time_ns;
  if ($resolve_time_ns !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $resolve_time_ns);
  }

  // optional Failure failure = 5;
  let $failure = message.failure;
  if ($failure !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeFailure($failure, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes preimage = 6;
  let $preimage = message.preimage;
  if ($preimage !== undefined) {
    writeVarint32(bb, 50);
    writeVarint32(bb, $preimage.length), writeBytes(bb, $preimage);
  }
}

export function decodeHTLCAttempt(binary: Uint8Array): HTLCAttempt {
  return _decodeHTLCAttempt(wrapByteBuffer(binary));
}

function _decodeHTLCAttempt(bb: ByteBuffer): HTLCAttempt {
  let message: HTLCAttempt = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 attempt_id = 7;
      case 7: {
        message.attempt_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional HTLCStatus status = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.status = _decodeHTLCStatus(bb);
        bb.limit = limit;
        break;
      }

      // optional Route route = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.route = _decodeRoute(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 attempt_time_ns = 3;
      case 3: {
        message.attempt_time_ns = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 resolve_time_ns = 4;
      case 4: {
        message.resolve_time_ns = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional Failure failure = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.failure = _decodeFailure(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes preimage = 6;
      case 6: {
        message.preimage = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPaymentsRequest {
  include_incomplete?: boolean;
  index_offset?: Long;
  max_payments?: Long;
  reversed?: boolean;
  count_total_payments?: boolean;
  creation_date_start?: Long;
  creation_date_end?: Long;
}

export function encodeListPaymentsRequest(message: ListPaymentsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPaymentsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListPaymentsRequest(message: ListPaymentsRequest, bb: ByteBuffer): void {
  // optional bool include_incomplete = 1;
  let $include_incomplete = message.include_incomplete;
  if ($include_incomplete !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $include_incomplete ? 1 : 0);
  }

  // optional uint64 index_offset = 2;
  let $index_offset = message.index_offset;
  if ($index_offset !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $index_offset);
  }

  // optional uint64 max_payments = 3;
  let $max_payments = message.max_payments;
  if ($max_payments !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $max_payments);
  }

  // optional bool reversed = 4;
  let $reversed = message.reversed;
  if ($reversed !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $reversed ? 1 : 0);
  }

  // optional bool count_total_payments = 5;
  let $count_total_payments = message.count_total_payments;
  if ($count_total_payments !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $count_total_payments ? 1 : 0);
  }

  // optional uint64 creation_date_start = 6;
  let $creation_date_start = message.creation_date_start;
  if ($creation_date_start !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $creation_date_start);
  }

  // optional uint64 creation_date_end = 7;
  let $creation_date_end = message.creation_date_end;
  if ($creation_date_end !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $creation_date_end);
  }
}

export function decodeListPaymentsRequest(binary: Uint8Array): ListPaymentsRequest {
  return _decodeListPaymentsRequest(wrapByteBuffer(binary));
}

function _decodeListPaymentsRequest(bb: ByteBuffer): ListPaymentsRequest {
  let message: ListPaymentsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool include_incomplete = 1;
      case 1: {
        message.include_incomplete = !!readByte(bb);
        break;
      }

      // optional uint64 index_offset = 2;
      case 2: {
        message.index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 max_payments = 3;
      case 3: {
        message.max_payments = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool reversed = 4;
      case 4: {
        message.reversed = !!readByte(bb);
        break;
      }

      // optional bool count_total_payments = 5;
      case 5: {
        message.count_total_payments = !!readByte(bb);
        break;
      }

      // optional uint64 creation_date_start = 6;
      case 6: {
        message.creation_date_start = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 creation_date_end = 7;
      case 7: {
        message.creation_date_end = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPaymentsResponse {
  payments?: Payment[];
  first_index_offset?: Long;
  last_index_offset?: Long;
  total_num_payments?: Long;
}

export function encodeListPaymentsResponse(message: ListPaymentsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPaymentsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListPaymentsResponse(message: ListPaymentsResponse, bb: ByteBuffer): void {
  // repeated Payment payments = 1;
  let array$payments = message.payments;
  if (array$payments !== undefined) {
    for (let value of array$payments) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodePayment(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 first_index_offset = 2;
  let $first_index_offset = message.first_index_offset;
  if ($first_index_offset !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $first_index_offset);
  }

  // optional uint64 last_index_offset = 3;
  let $last_index_offset = message.last_index_offset;
  if ($last_index_offset !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $last_index_offset);
  }

  // optional uint64 total_num_payments = 4;
  let $total_num_payments = message.total_num_payments;
  if ($total_num_payments !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $total_num_payments);
  }
}

export function decodeListPaymentsResponse(binary: Uint8Array): ListPaymentsResponse {
  return _decodeListPaymentsResponse(wrapByteBuffer(binary));
}

function _decodeListPaymentsResponse(bb: ByteBuffer): ListPaymentsResponse {
  let message: ListPaymentsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated Payment payments = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.payments || (message.payments = []);
        values.push(_decodePayment(bb));
        bb.limit = limit;
        break;
      }

      // optional uint64 first_index_offset = 2;
      case 2: {
        message.first_index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 last_index_offset = 3;
      case 3: {
        message.last_index_offset = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 total_num_payments = 4;
      case 4: {
        message.total_num_payments = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeletePaymentRequest {
  payment_hash?: Uint8Array;
  failed_htlcs_only?: boolean;
}

export function encodeDeletePaymentRequest(message: DeletePaymentRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeletePaymentRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeDeletePaymentRequest(message: DeletePaymentRequest, bb: ByteBuffer): void {
  // optional bytes payment_hash = 1;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $payment_hash.length), writeBytes(bb, $payment_hash);
  }

  // optional bool failed_htlcs_only = 2;
  let $failed_htlcs_only = message.failed_htlcs_only;
  if ($failed_htlcs_only !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $failed_htlcs_only ? 1 : 0);
  }
}

export function decodeDeletePaymentRequest(binary: Uint8Array): DeletePaymentRequest {
  return _decodeDeletePaymentRequest(wrapByteBuffer(binary));
}

function _decodeDeletePaymentRequest(bb: ByteBuffer): DeletePaymentRequest {
  let message: DeletePaymentRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes payment_hash = 1;
      case 1: {
        message.payment_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool failed_htlcs_only = 2;
      case 2: {
        message.failed_htlcs_only = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeleteAllPaymentsRequest {
  failed_payments_only?: boolean;
  failed_htlcs_only?: boolean;
}

export function encodeDeleteAllPaymentsRequest(message: DeleteAllPaymentsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeleteAllPaymentsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeDeleteAllPaymentsRequest(message: DeleteAllPaymentsRequest, bb: ByteBuffer): void {
  // optional bool failed_payments_only = 1;
  let $failed_payments_only = message.failed_payments_only;
  if ($failed_payments_only !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $failed_payments_only ? 1 : 0);
  }

  // optional bool failed_htlcs_only = 2;
  let $failed_htlcs_only = message.failed_htlcs_only;
  if ($failed_htlcs_only !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $failed_htlcs_only ? 1 : 0);
  }
}

export function decodeDeleteAllPaymentsRequest(binary: Uint8Array): DeleteAllPaymentsRequest {
  return _decodeDeleteAllPaymentsRequest(wrapByteBuffer(binary));
}

function _decodeDeleteAllPaymentsRequest(bb: ByteBuffer): DeleteAllPaymentsRequest {
  let message: DeleteAllPaymentsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool failed_payments_only = 1;
      case 1: {
        message.failed_payments_only = !!readByte(bb);
        break;
      }

      // optional bool failed_htlcs_only = 2;
      case 2: {
        message.failed_htlcs_only = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeletePaymentResponse {
}

export function encodeDeletePaymentResponse(message: DeletePaymentResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeletePaymentResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeDeletePaymentResponse(message: DeletePaymentResponse, bb: ByteBuffer): void {
}

export function decodeDeletePaymentResponse(binary: Uint8Array): DeletePaymentResponse {
  return _decodeDeletePaymentResponse(wrapByteBuffer(binary));
}

function _decodeDeletePaymentResponse(bb: ByteBuffer): DeletePaymentResponse {
  let message: DeletePaymentResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeleteAllPaymentsResponse {
}

export function encodeDeleteAllPaymentsResponse(message: DeleteAllPaymentsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeleteAllPaymentsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeDeleteAllPaymentsResponse(message: DeleteAllPaymentsResponse, bb: ByteBuffer): void {
}

export function decodeDeleteAllPaymentsResponse(binary: Uint8Array): DeleteAllPaymentsResponse {
  return _decodeDeleteAllPaymentsResponse(wrapByteBuffer(binary));
}

function _decodeDeleteAllPaymentsResponse(bb: ByteBuffer): DeleteAllPaymentsResponse {
  let message: DeleteAllPaymentsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AbandonChannelRequest {
  channel_point?: ChannelPoint;
  pending_funding_shim_only?: boolean;
  i_know_what_i_am_doing?: boolean;
}

export function encodeAbandonChannelRequest(message: AbandonChannelRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeAbandonChannelRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeAbandonChannelRequest(message: AbandonChannelRequest, bb: ByteBuffer): void {
  // optional ChannelPoint channel_point = 1;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelPoint($channel_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bool pending_funding_shim_only = 2;
  let $pending_funding_shim_only = message.pending_funding_shim_only;
  if ($pending_funding_shim_only !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $pending_funding_shim_only ? 1 : 0);
  }

  // optional bool i_know_what_i_am_doing = 3;
  let $i_know_what_i_am_doing = message.i_know_what_i_am_doing;
  if ($i_know_what_i_am_doing !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $i_know_what_i_am_doing ? 1 : 0);
  }
}

export function decodeAbandonChannelRequest(binary: Uint8Array): AbandonChannelRequest {
  return _decodeAbandonChannelRequest(wrapByteBuffer(binary));
}

function _decodeAbandonChannelRequest(bb: ByteBuffer): AbandonChannelRequest {
  let message: AbandonChannelRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelPoint channel_point = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.channel_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional bool pending_funding_shim_only = 2;
      case 2: {
        message.pending_funding_shim_only = !!readByte(bb);
        break;
      }

      // optional bool i_know_what_i_am_doing = 3;
      case 3: {
        message.i_know_what_i_am_doing = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface AbandonChannelResponse {
}

export function encodeAbandonChannelResponse(message: AbandonChannelResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeAbandonChannelResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeAbandonChannelResponse(message: AbandonChannelResponse, bb: ByteBuffer): void {
}

export function decodeAbandonChannelResponse(binary: Uint8Array): AbandonChannelResponse {
  return _decodeAbandonChannelResponse(wrapByteBuffer(binary));
}

function _decodeAbandonChannelResponse(bb: ByteBuffer): AbandonChannelResponse {
  let message: AbandonChannelResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DebugLevelRequest {
  show?: boolean;
  level_spec?: string;
}

export function encodeDebugLevelRequest(message: DebugLevelRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeDebugLevelRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeDebugLevelRequest(message: DebugLevelRequest, bb: ByteBuffer): void {
  // optional bool show = 1;
  let $show = message.show;
  if ($show !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $show ? 1 : 0);
  }

  // optional string level_spec = 2;
  let $level_spec = message.level_spec;
  if ($level_spec !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $level_spec);
  }
}

export function decodeDebugLevelRequest(binary: Uint8Array): DebugLevelRequest {
  return _decodeDebugLevelRequest(wrapByteBuffer(binary));
}

function _decodeDebugLevelRequest(bb: ByteBuffer): DebugLevelRequest {
  let message: DebugLevelRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool show = 1;
      case 1: {
        message.show = !!readByte(bb);
        break;
      }

      // optional string level_spec = 2;
      case 2: {
        message.level_spec = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DebugLevelResponse {
  sub_systems?: string;
}

export function encodeDebugLevelResponse(message: DebugLevelResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeDebugLevelResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeDebugLevelResponse(message: DebugLevelResponse, bb: ByteBuffer): void {
  // optional string sub_systems = 1;
  let $sub_systems = message.sub_systems;
  if ($sub_systems !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $sub_systems);
  }
}

export function decodeDebugLevelResponse(binary: Uint8Array): DebugLevelResponse {
  return _decodeDebugLevelResponse(wrapByteBuffer(binary));
}

function _decodeDebugLevelResponse(bb: ByteBuffer): DebugLevelResponse {
  let message: DebugLevelResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string sub_systems = 1;
      case 1: {
        message.sub_systems = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PayReqString {
  pay_req?: string;
}

export function encodePayReqString(message: PayReqString): Uint8Array {
  let bb = popByteBuffer();
  _encodePayReqString(message, bb);
  return toUint8Array(bb);
}

function _encodePayReqString(message: PayReqString, bb: ByteBuffer): void {
  // optional string pay_req = 1;
  let $pay_req = message.pay_req;
  if ($pay_req !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $pay_req);
  }
}

export function decodePayReqString(binary: Uint8Array): PayReqString {
  return _decodePayReqString(wrapByteBuffer(binary));
}

function _decodePayReqString(bb: ByteBuffer): PayReqString {
  let message: PayReqString = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string pay_req = 1;
      case 1: {
        message.pay_req = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PayReq {
  destination?: string;
  payment_hash?: string;
  num_satoshis?: Long;
  timestamp?: Long;
  expiry?: Long;
  description?: string;
  description_hash?: string;
  fallback_addr?: string;
  cltv_expiry?: Long;
  route_hints?: RouteHint[];
  payment_addr?: Uint8Array;
  num_msat?: Long;
  features?: { [key: number]: Feature };
}

export function encodePayReq(message: PayReq): Uint8Array {
  let bb = popByteBuffer();
  _encodePayReq(message, bb);
  return toUint8Array(bb);
}

function _encodePayReq(message: PayReq, bb: ByteBuffer): void {
  // optional string destination = 1;
  let $destination = message.destination;
  if ($destination !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $destination);
  }

  // optional string payment_hash = 2;
  let $payment_hash = message.payment_hash;
  if ($payment_hash !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $payment_hash);
  }

  // optional int64 num_satoshis = 3;
  let $num_satoshis = message.num_satoshis;
  if ($num_satoshis !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $num_satoshis);
  }

  // optional int64 timestamp = 4;
  let $timestamp = message.timestamp;
  if ($timestamp !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $timestamp);
  }

  // optional int64 expiry = 5;
  let $expiry = message.expiry;
  if ($expiry !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $expiry);
  }

  // optional string description = 6;
  let $description = message.description;
  if ($description !== undefined) {
    writeVarint32(bb, 50);
    writeString(bb, $description);
  }

  // optional string description_hash = 7;
  let $description_hash = message.description_hash;
  if ($description_hash !== undefined) {
    writeVarint32(bb, 58);
    writeString(bb, $description_hash);
  }

  // optional string fallback_addr = 8;
  let $fallback_addr = message.fallback_addr;
  if ($fallback_addr !== undefined) {
    writeVarint32(bb, 66);
    writeString(bb, $fallback_addr);
  }

  // optional int64 cltv_expiry = 9;
  let $cltv_expiry = message.cltv_expiry;
  if ($cltv_expiry !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $cltv_expiry);
  }

  // repeated RouteHint route_hints = 10;
  let array$route_hints = message.route_hints;
  if (array$route_hints !== undefined) {
    for (let value of array$route_hints) {
      writeVarint32(bb, 82);
      let nested = popByteBuffer();
      _encodeRouteHint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bytes payment_addr = 11;
  let $payment_addr = message.payment_addr;
  if ($payment_addr !== undefined) {
    writeVarint32(bb, 90);
    writeVarint32(bb, $payment_addr.length), writeBytes(bb, $payment_addr);
  }

  // optional int64 num_msat = 12;
  let $num_msat = message.num_msat;
  if ($num_msat !== undefined) {
    writeVarint32(bb, 96);
    writeVarint64(bb, $num_msat);
  }

  // optional map<uint32, Feature> features = 13;
  let map$features = message.features;
  if (map$features !== undefined) {
    for (let key in map$features) {
      let nested = popByteBuffer();
      let value = map$features[key];
      writeVarint32(nested, 8);
      writeVarint32(nested, +key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeFeature(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 106);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodePayReq(binary: Uint8Array): PayReq {
  return _decodePayReq(wrapByteBuffer(binary));
}

function _decodePayReq(bb: ByteBuffer): PayReq {
  let message: PayReq = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string destination = 1;
      case 1: {
        message.destination = readString(bb, readVarint32(bb));
        break;
      }

      // optional string payment_hash = 2;
      case 2: {
        message.payment_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 num_satoshis = 3;
      case 3: {
        message.num_satoshis = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 timestamp = 4;
      case 4: {
        message.timestamp = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 expiry = 5;
      case 5: {
        message.expiry = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional string description = 6;
      case 6: {
        message.description = readString(bb, readVarint32(bb));
        break;
      }

      // optional string description_hash = 7;
      case 7: {
        message.description_hash = readString(bb, readVarint32(bb));
        break;
      }

      // optional string fallback_addr = 8;
      case 8: {
        message.fallback_addr = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 cltv_expiry = 9;
      case 9: {
        message.cltv_expiry = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // repeated RouteHint route_hints = 10;
      case 10: {
        let limit = pushTemporaryLength(bb);
        let values = message.route_hints || (message.route_hints = []);
        values.push(_decodeRouteHint(bb));
        bb.limit = limit;
        break;
      }

      // optional bytes payment_addr = 11;
      case 11: {
        message.payment_addr = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional int64 num_msat = 12;
      case 12: {
        message.num_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional map<uint32, Feature> features = 13;
      case 13: {
        let values = message.features || (message.features = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: number | undefined;
        let value: Feature | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readVarint32(bb) >>> 0;
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeFeature(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: features");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Feature {
  name?: string;
  is_required?: boolean;
  is_known?: boolean;
}

export function encodeFeature(message: Feature): Uint8Array {
  let bb = popByteBuffer();
  _encodeFeature(message, bb);
  return toUint8Array(bb);
}

function _encodeFeature(message: Feature, bb: ByteBuffer): void {
  // optional string name = 2;
  let $name = message.name;
  if ($name !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $name);
  }

  // optional bool is_required = 3;
  let $is_required = message.is_required;
  if ($is_required !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $is_required ? 1 : 0);
  }

  // optional bool is_known = 4;
  let $is_known = message.is_known;
  if ($is_known !== undefined) {
    writeVarint32(bb, 32);
    writeByte(bb, $is_known ? 1 : 0);
  }
}

export function decodeFeature(binary: Uint8Array): Feature {
  return _decodeFeature(wrapByteBuffer(binary));
}

function _decodeFeature(bb: ByteBuffer): Feature {
  let message: Feature = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string name = 2;
      case 2: {
        message.name = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool is_required = 3;
      case 3: {
        message.is_required = !!readByte(bb);
        break;
      }

      // optional bool is_known = 4;
      case 4: {
        message.is_known = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FeeReportRequest {
}

export function encodeFeeReportRequest(message: FeeReportRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeFeeReportRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeFeeReportRequest(message: FeeReportRequest, bb: ByteBuffer): void {
}

export function decodeFeeReportRequest(binary: Uint8Array): FeeReportRequest {
  return _decodeFeeReportRequest(wrapByteBuffer(binary));
}

function _decodeFeeReportRequest(bb: ByteBuffer): FeeReportRequest {
  let message: FeeReportRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelFeeReport {
  chan_id?: Long;
  channel_point?: string;
  base_fee_msat?: Long;
  fee_per_mil?: Long;
  fee_rate?: number;
}

export function encodeChannelFeeReport(message: ChannelFeeReport): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelFeeReport(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelFeeReport(message: ChannelFeeReport, bb: ByteBuffer): void {
  // optional uint64 chan_id = 5;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $chan_id);
  }

  // optional string channel_point = 1;
  let $channel_point = message.channel_point;
  if ($channel_point !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $channel_point);
  }

  // optional int64 base_fee_msat = 2;
  let $base_fee_msat = message.base_fee_msat;
  if ($base_fee_msat !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $base_fee_msat);
  }

  // optional int64 fee_per_mil = 3;
  let $fee_per_mil = message.fee_per_mil;
  if ($fee_per_mil !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $fee_per_mil);
  }

  // optional double fee_rate = 4;
  let $fee_rate = message.fee_rate;
  if ($fee_rate !== undefined) {
    writeVarint32(bb, 33);
    writeDouble(bb, $fee_rate);
  }
}

export function decodeChannelFeeReport(binary: Uint8Array): ChannelFeeReport {
  return _decodeChannelFeeReport(wrapByteBuffer(binary));
}

function _decodeChannelFeeReport(bb: ByteBuffer): ChannelFeeReport {
  let message: ChannelFeeReport = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 chan_id = 5;
      case 5: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string channel_point = 1;
      case 1: {
        message.channel_point = readString(bb, readVarint32(bb));
        break;
      }

      // optional int64 base_fee_msat = 2;
      case 2: {
        message.base_fee_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional int64 fee_per_mil = 3;
      case 3: {
        message.fee_per_mil = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional double fee_rate = 4;
      case 4: {
        message.fee_rate = readDouble(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FeeReportResponse {
  channel_fees?: ChannelFeeReport[];
  day_fee_sum?: Long;
  week_fee_sum?: Long;
  month_fee_sum?: Long;
}

export function encodeFeeReportResponse(message: FeeReportResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeFeeReportResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeFeeReportResponse(message: FeeReportResponse, bb: ByteBuffer): void {
  // repeated ChannelFeeReport channel_fees = 1;
  let array$channel_fees = message.channel_fees;
  if (array$channel_fees !== undefined) {
    for (let value of array$channel_fees) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeChannelFeeReport(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 day_fee_sum = 2;
  let $day_fee_sum = message.day_fee_sum;
  if ($day_fee_sum !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $day_fee_sum);
  }

  // optional uint64 week_fee_sum = 3;
  let $week_fee_sum = message.week_fee_sum;
  if ($week_fee_sum !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $week_fee_sum);
  }

  // optional uint64 month_fee_sum = 4;
  let $month_fee_sum = message.month_fee_sum;
  if ($month_fee_sum !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $month_fee_sum);
  }
}

export function decodeFeeReportResponse(binary: Uint8Array): FeeReportResponse {
  return _decodeFeeReportResponse(wrapByteBuffer(binary));
}

function _decodeFeeReportResponse(bb: ByteBuffer): FeeReportResponse {
  let message: FeeReportResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated ChannelFeeReport channel_fees = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.channel_fees || (message.channel_fees = []);
        values.push(_decodeChannelFeeReport(bb));
        bb.limit = limit;
        break;
      }

      // optional uint64 day_fee_sum = 2;
      case 2: {
        message.day_fee_sum = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 week_fee_sum = 3;
      case 3: {
        message.week_fee_sum = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 month_fee_sum = 4;
      case 4: {
        message.month_fee_sum = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PolicyUpdateRequest {
  global?: boolean;
  chan_point?: ChannelPoint;
  base_fee_msat?: Long;
  fee_rate?: number;
  fee_rate_ppm?: number;
  time_lock_delta?: number;
  max_htlc_msat?: Long;
  min_htlc_msat?: Long;
  min_htlc_msat_specified?: boolean;
}

export function encodePolicyUpdateRequest(message: PolicyUpdateRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodePolicyUpdateRequest(message, bb);
  return toUint8Array(bb);
}

function _encodePolicyUpdateRequest(message: PolicyUpdateRequest, bb: ByteBuffer): void {
  // optional bool global = 1;
  let $global = message.global;
  if ($global !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $global ? 1 : 0);
  }

  // optional ChannelPoint chan_point = 2;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional int64 base_fee_msat = 3;
  let $base_fee_msat = message.base_fee_msat;
  if ($base_fee_msat !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $base_fee_msat);
  }

  // optional double fee_rate = 4;
  let $fee_rate = message.fee_rate;
  if ($fee_rate !== undefined) {
    writeVarint32(bb, 33);
    writeDouble(bb, $fee_rate);
  }

  // optional uint32 fee_rate_ppm = 9;
  let $fee_rate_ppm = message.fee_rate_ppm;
  if ($fee_rate_ppm !== undefined) {
    writeVarint32(bb, 72);
    writeVarint32(bb, $fee_rate_ppm);
  }

  // optional uint32 time_lock_delta = 5;
  let $time_lock_delta = message.time_lock_delta;
  if ($time_lock_delta !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $time_lock_delta);
  }

  // optional uint64 max_htlc_msat = 6;
  let $max_htlc_msat = message.max_htlc_msat;
  if ($max_htlc_msat !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $max_htlc_msat);
  }

  // optional uint64 min_htlc_msat = 7;
  let $min_htlc_msat = message.min_htlc_msat;
  if ($min_htlc_msat !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $min_htlc_msat);
  }

  // optional bool min_htlc_msat_specified = 8;
  let $min_htlc_msat_specified = message.min_htlc_msat_specified;
  if ($min_htlc_msat_specified !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $min_htlc_msat_specified ? 1 : 0);
  }
}

export function decodePolicyUpdateRequest(binary: Uint8Array): PolicyUpdateRequest {
  return _decodePolicyUpdateRequest(wrapByteBuffer(binary));
}

function _decodePolicyUpdateRequest(bb: ByteBuffer): PolicyUpdateRequest {
  let message: PolicyUpdateRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool global = 1;
      case 1: {
        message.global = !!readByte(bb);
        break;
      }

      // optional ChannelPoint chan_point = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional int64 base_fee_msat = 3;
      case 3: {
        message.base_fee_msat = readVarint64(bb, /* unsigned */ false);
        break;
      }

      // optional double fee_rate = 4;
      case 4: {
        message.fee_rate = readDouble(bb);
        break;
      }

      // optional uint32 fee_rate_ppm = 9;
      case 9: {
        message.fee_rate_ppm = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 time_lock_delta = 5;
      case 5: {
        message.time_lock_delta = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 max_htlc_msat = 6;
      case 6: {
        message.max_htlc_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 min_htlc_msat = 7;
      case 7: {
        message.min_htlc_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool min_htlc_msat_specified = 8;
      case 8: {
        message.min_htlc_msat_specified = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface FailedUpdate {
  outpoint?: OutPoint;
  reason?: UpdateFailure;
  update_error?: string;
}

export function encodeFailedUpdate(message: FailedUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeFailedUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeFailedUpdate(message: FailedUpdate, bb: ByteBuffer): void {
  // optional OutPoint outpoint = 1;
  let $outpoint = message.outpoint;
  if ($outpoint !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeOutPoint($outpoint, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional UpdateFailure reason = 2;
  let $reason = message.reason;
  if ($reason !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, encodeUpdateFailure[$reason]);
  }

  // optional string update_error = 3;
  let $update_error = message.update_error;
  if ($update_error !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $update_error);
  }
}

export function decodeFailedUpdate(binary: Uint8Array): FailedUpdate {
  return _decodeFailedUpdate(wrapByteBuffer(binary));
}

function _decodeFailedUpdate(bb: ByteBuffer): FailedUpdate {
  let message: FailedUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional OutPoint outpoint = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.outpoint = _decodeOutPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional UpdateFailure reason = 2;
      case 2: {
        message.reason = decodeUpdateFailure[readVarint32(bb)];
        break;
      }

      // optional string update_error = 3;
      case 3: {
        message.update_error = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface PolicyUpdateResponse {
  failed_updates?: FailedUpdate[];
}

export function encodePolicyUpdateResponse(message: PolicyUpdateResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodePolicyUpdateResponse(message, bb);
  return toUint8Array(bb);
}

function _encodePolicyUpdateResponse(message: PolicyUpdateResponse, bb: ByteBuffer): void {
  // repeated FailedUpdate failed_updates = 1;
  let array$failed_updates = message.failed_updates;
  if (array$failed_updates !== undefined) {
    for (let value of array$failed_updates) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeFailedUpdate(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodePolicyUpdateResponse(binary: Uint8Array): PolicyUpdateResponse {
  return _decodePolicyUpdateResponse(wrapByteBuffer(binary));
}

function _decodePolicyUpdateResponse(bb: ByteBuffer): PolicyUpdateResponse {
  let message: PolicyUpdateResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated FailedUpdate failed_updates = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.failed_updates || (message.failed_updates = []);
        values.push(_decodeFailedUpdate(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ForwardingHistoryRequest {
  start_time?: Long;
  end_time?: Long;
  index_offset?: number;
  num_max_events?: number;
  peer_alias_lookup?: boolean;
}

export function encodeForwardingHistoryRequest(message: ForwardingHistoryRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeForwardingHistoryRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeForwardingHistoryRequest(message: ForwardingHistoryRequest, bb: ByteBuffer): void {
  // optional uint64 start_time = 1;
  let $start_time = message.start_time;
  if ($start_time !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $start_time);
  }

  // optional uint64 end_time = 2;
  let $end_time = message.end_time;
  if ($end_time !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $end_time);
  }

  // optional uint32 index_offset = 3;
  let $index_offset = message.index_offset;
  if ($index_offset !== undefined) {
    writeVarint32(bb, 24);
    writeVarint32(bb, $index_offset);
  }

  // optional uint32 num_max_events = 4;
  let $num_max_events = message.num_max_events;
  if ($num_max_events !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $num_max_events);
  }

  // optional bool peer_alias_lookup = 5;
  let $peer_alias_lookup = message.peer_alias_lookup;
  if ($peer_alias_lookup !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $peer_alias_lookup ? 1 : 0);
  }
}

export function decodeForwardingHistoryRequest(binary: Uint8Array): ForwardingHistoryRequest {
  return _decodeForwardingHistoryRequest(wrapByteBuffer(binary));
}

function _decodeForwardingHistoryRequest(bb: ByteBuffer): ForwardingHistoryRequest {
  let message: ForwardingHistoryRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 start_time = 1;
      case 1: {
        message.start_time = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 end_time = 2;
      case 2: {
        message.end_time = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 index_offset = 3;
      case 3: {
        message.index_offset = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 num_max_events = 4;
      case 4: {
        message.num_max_events = readVarint32(bb) >>> 0;
        break;
      }

      // optional bool peer_alias_lookup = 5;
      case 5: {
        message.peer_alias_lookup = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ForwardingEvent {
  timestamp?: Long;
  chan_id_in?: Long;
  chan_id_out?: Long;
  amt_in?: Long;
  amt_out?: Long;
  fee?: Long;
  fee_msat?: Long;
  amt_in_msat?: Long;
  amt_out_msat?: Long;
  timestamp_ns?: Long;
  peer_alias_in?: string;
  peer_alias_out?: string;
}

export function encodeForwardingEvent(message: ForwardingEvent): Uint8Array {
  let bb = popByteBuffer();
  _encodeForwardingEvent(message, bb);
  return toUint8Array(bb);
}

function _encodeForwardingEvent(message: ForwardingEvent, bb: ByteBuffer): void {
  // optional uint64 timestamp = 1;
  let $timestamp = message.timestamp;
  if ($timestamp !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $timestamp);
  }

  // optional uint64 chan_id_in = 2;
  let $chan_id_in = message.chan_id_in;
  if ($chan_id_in !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $chan_id_in);
  }

  // optional uint64 chan_id_out = 4;
  let $chan_id_out = message.chan_id_out;
  if ($chan_id_out !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $chan_id_out);
  }

  // optional uint64 amt_in = 5;
  let $amt_in = message.amt_in;
  if ($amt_in !== undefined) {
    writeVarint32(bb, 40);
    writeVarint64(bb, $amt_in);
  }

  // optional uint64 amt_out = 6;
  let $amt_out = message.amt_out;
  if ($amt_out !== undefined) {
    writeVarint32(bb, 48);
    writeVarint64(bb, $amt_out);
  }

  // optional uint64 fee = 7;
  let $fee = message.fee;
  if ($fee !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $fee);
  }

  // optional uint64 fee_msat = 8;
  let $fee_msat = message.fee_msat;
  if ($fee_msat !== undefined) {
    writeVarint32(bb, 64);
    writeVarint64(bb, $fee_msat);
  }

  // optional uint64 amt_in_msat = 9;
  let $amt_in_msat = message.amt_in_msat;
  if ($amt_in_msat !== undefined) {
    writeVarint32(bb, 72);
    writeVarint64(bb, $amt_in_msat);
  }

  // optional uint64 amt_out_msat = 10;
  let $amt_out_msat = message.amt_out_msat;
  if ($amt_out_msat !== undefined) {
    writeVarint32(bb, 80);
    writeVarint64(bb, $amt_out_msat);
  }

  // optional uint64 timestamp_ns = 11;
  let $timestamp_ns = message.timestamp_ns;
  if ($timestamp_ns !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $timestamp_ns);
  }

  // optional string peer_alias_in = 12;
  let $peer_alias_in = message.peer_alias_in;
  if ($peer_alias_in !== undefined) {
    writeVarint32(bb, 98);
    writeString(bb, $peer_alias_in);
  }

  // optional string peer_alias_out = 13;
  let $peer_alias_out = message.peer_alias_out;
  if ($peer_alias_out !== undefined) {
    writeVarint32(bb, 106);
    writeString(bb, $peer_alias_out);
  }
}

export function decodeForwardingEvent(binary: Uint8Array): ForwardingEvent {
  return _decodeForwardingEvent(wrapByteBuffer(binary));
}

function _decodeForwardingEvent(bb: ByteBuffer): ForwardingEvent {
  let message: ForwardingEvent = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 timestamp = 1;
      case 1: {
        message.timestamp = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 chan_id_in = 2;
      case 2: {
        message.chan_id_in = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 chan_id_out = 4;
      case 4: {
        message.chan_id_out = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 amt_in = 5;
      case 5: {
        message.amt_in = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 amt_out = 6;
      case 6: {
        message.amt_out = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 fee = 7;
      case 7: {
        message.fee = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 fee_msat = 8;
      case 8: {
        message.fee_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 amt_in_msat = 9;
      case 9: {
        message.amt_in_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 amt_out_msat = 10;
      case 10: {
        message.amt_out_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint64 timestamp_ns = 11;
      case 11: {
        message.timestamp_ns = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional string peer_alias_in = 12;
      case 12: {
        message.peer_alias_in = readString(bb, readVarint32(bb));
        break;
      }

      // optional string peer_alias_out = 13;
      case 13: {
        message.peer_alias_out = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ForwardingHistoryResponse {
  forwarding_events?: ForwardingEvent[];
  last_offset_index?: number;
}

export function encodeForwardingHistoryResponse(message: ForwardingHistoryResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeForwardingHistoryResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeForwardingHistoryResponse(message: ForwardingHistoryResponse, bb: ByteBuffer): void {
  // repeated ForwardingEvent forwarding_events = 1;
  let array$forwarding_events = message.forwarding_events;
  if (array$forwarding_events !== undefined) {
    for (let value of array$forwarding_events) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeForwardingEvent(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint32 last_offset_index = 2;
  let $last_offset_index = message.last_offset_index;
  if ($last_offset_index !== undefined) {
    writeVarint32(bb, 16);
    writeVarint32(bb, $last_offset_index);
  }
}

export function decodeForwardingHistoryResponse(binary: Uint8Array): ForwardingHistoryResponse {
  return _decodeForwardingHistoryResponse(wrapByteBuffer(binary));
}

function _decodeForwardingHistoryResponse(bb: ByteBuffer): ForwardingHistoryResponse {
  let message: ForwardingHistoryResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated ForwardingEvent forwarding_events = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.forwarding_events || (message.forwarding_events = []);
        values.push(_decodeForwardingEvent(bb));
        bb.limit = limit;
        break;
      }

      // optional uint32 last_offset_index = 2;
      case 2: {
        message.last_offset_index = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ExportChannelBackupRequest {
  chan_point?: ChannelPoint;
}

export function encodeExportChannelBackupRequest(message: ExportChannelBackupRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeExportChannelBackupRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeExportChannelBackupRequest(message: ExportChannelBackupRequest, bb: ByteBuffer): void {
  // optional ChannelPoint chan_point = 1;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeExportChannelBackupRequest(binary: Uint8Array): ExportChannelBackupRequest {
  return _decodeExportChannelBackupRequest(wrapByteBuffer(binary));
}

function _decodeExportChannelBackupRequest(bb: ByteBuffer): ExportChannelBackupRequest {
  let message: ExportChannelBackupRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelPoint chan_point = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelBackup {
  chan_point?: ChannelPoint;
  chan_backup?: Uint8Array;
}

export function encodeChannelBackup(message: ChannelBackup): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelBackup(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelBackup(message: ChannelBackup, bb: ByteBuffer): void {
  // optional ChannelPoint chan_point = 1;
  let $chan_point = message.chan_point;
  if ($chan_point !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelPoint($chan_point, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes chan_backup = 2;
  let $chan_backup = message.chan_backup;
  if ($chan_backup !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $chan_backup.length), writeBytes(bb, $chan_backup);
  }
}

export function decodeChannelBackup(binary: Uint8Array): ChannelBackup {
  return _decodeChannelBackup(wrapByteBuffer(binary));
}

function _decodeChannelBackup(bb: ByteBuffer): ChannelBackup {
  let message: ChannelBackup = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelPoint chan_point = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.chan_point = _decodeChannelPoint(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes chan_backup = 2;
      case 2: {
        message.chan_backup = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MultiChanBackup {
  chan_points?: ChannelPoint[];
  multi_chan_backup?: Uint8Array;
}

export function encodeMultiChanBackup(message: MultiChanBackup): Uint8Array {
  let bb = popByteBuffer();
  _encodeMultiChanBackup(message, bb);
  return toUint8Array(bb);
}

function _encodeMultiChanBackup(message: MultiChanBackup, bb: ByteBuffer): void {
  // repeated ChannelPoint chan_points = 1;
  let array$chan_points = message.chan_points;
  if (array$chan_points !== undefined) {
    for (let value of array$chan_points) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeChannelPoint(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional bytes multi_chan_backup = 2;
  let $multi_chan_backup = message.multi_chan_backup;
  if ($multi_chan_backup !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $multi_chan_backup.length), writeBytes(bb, $multi_chan_backup);
  }
}

export function decodeMultiChanBackup(binary: Uint8Array): MultiChanBackup {
  return _decodeMultiChanBackup(wrapByteBuffer(binary));
}

function _decodeMultiChanBackup(bb: ByteBuffer): MultiChanBackup {
  let message: MultiChanBackup = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated ChannelPoint chan_points = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.chan_points || (message.chan_points = []);
        values.push(_decodeChannelPoint(bb));
        bb.limit = limit;
        break;
      }

      // optional bytes multi_chan_backup = 2;
      case 2: {
        message.multi_chan_backup = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChanBackupExportRequest {
}

export function encodeChanBackupExportRequest(message: ChanBackupExportRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeChanBackupExportRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeChanBackupExportRequest(message: ChanBackupExportRequest, bb: ByteBuffer): void {
}

export function decodeChanBackupExportRequest(binary: Uint8Array): ChanBackupExportRequest {
  return _decodeChanBackupExportRequest(wrapByteBuffer(binary));
}

function _decodeChanBackupExportRequest(bb: ByteBuffer): ChanBackupExportRequest {
  let message: ChanBackupExportRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChanBackupSnapshot {
  single_chan_backups?: ChannelBackups;
  multi_chan_backup?: MultiChanBackup;
}

export function encodeChanBackupSnapshot(message: ChanBackupSnapshot): Uint8Array {
  let bb = popByteBuffer();
  _encodeChanBackupSnapshot(message, bb);
  return toUint8Array(bb);
}

function _encodeChanBackupSnapshot(message: ChanBackupSnapshot, bb: ByteBuffer): void {
  // optional ChannelBackups single_chan_backups = 1;
  let $single_chan_backups = message.single_chan_backups;
  if ($single_chan_backups !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelBackups($single_chan_backups, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional MultiChanBackup multi_chan_backup = 2;
  let $multi_chan_backup = message.multi_chan_backup;
  if ($multi_chan_backup !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeMultiChanBackup($multi_chan_backup, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeChanBackupSnapshot(binary: Uint8Array): ChanBackupSnapshot {
  return _decodeChanBackupSnapshot(wrapByteBuffer(binary));
}

function _decodeChanBackupSnapshot(bb: ByteBuffer): ChanBackupSnapshot {
  let message: ChanBackupSnapshot = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelBackups single_chan_backups = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.single_chan_backups = _decodeChannelBackups(bb);
        bb.limit = limit;
        break;
      }

      // optional MultiChanBackup multi_chan_backup = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.multi_chan_backup = _decodeMultiChanBackup(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelBackups {
  chan_backups?: ChannelBackup[];
}

export function encodeChannelBackups(message: ChannelBackups): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelBackups(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelBackups(message: ChannelBackups, bb: ByteBuffer): void {
  // repeated ChannelBackup chan_backups = 1;
  let array$chan_backups = message.chan_backups;
  if (array$chan_backups !== undefined) {
    for (let value of array$chan_backups) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeChannelBackup(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeChannelBackups(binary: Uint8Array): ChannelBackups {
  return _decodeChannelBackups(wrapByteBuffer(binary));
}

function _decodeChannelBackups(bb: ByteBuffer): ChannelBackups {
  let message: ChannelBackups = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated ChannelBackup chan_backups = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.chan_backups || (message.chan_backups = []);
        values.push(_decodeChannelBackup(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RestoreChanBackupRequest {
  chan_backups?: ChannelBackups;
  multi_chan_backup?: Uint8Array;
}

export function encodeRestoreChanBackupRequest(message: RestoreChanBackupRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeRestoreChanBackupRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeRestoreChanBackupRequest(message: RestoreChanBackupRequest, bb: ByteBuffer): void {
  // optional ChannelBackups chan_backups = 1;
  let $chan_backups = message.chan_backups;
  if ($chan_backups !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeChannelBackups($chan_backups, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bytes multi_chan_backup = 2;
  let $multi_chan_backup = message.multi_chan_backup;
  if ($multi_chan_backup !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $multi_chan_backup.length), writeBytes(bb, $multi_chan_backup);
  }
}

export function decodeRestoreChanBackupRequest(binary: Uint8Array): RestoreChanBackupRequest {
  return _decodeRestoreChanBackupRequest(wrapByteBuffer(binary));
}

function _decodeRestoreChanBackupRequest(bb: ByteBuffer): RestoreChanBackupRequest {
  let message: RestoreChanBackupRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional ChannelBackups chan_backups = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.chan_backups = _decodeChannelBackups(bb);
        bb.limit = limit;
        break;
      }

      // optional bytes multi_chan_backup = 2;
      case 2: {
        message.multi_chan_backup = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RestoreBackupResponse {
}

export function encodeRestoreBackupResponse(message: RestoreBackupResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeRestoreBackupResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeRestoreBackupResponse(message: RestoreBackupResponse, bb: ByteBuffer): void {
}

export function decodeRestoreBackupResponse(binary: Uint8Array): RestoreBackupResponse {
  return _decodeRestoreBackupResponse(wrapByteBuffer(binary));
}

function _decodeRestoreBackupResponse(bb: ByteBuffer): RestoreBackupResponse {
  let message: RestoreBackupResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelBackupSubscription {
}

export function encodeChannelBackupSubscription(message: ChannelBackupSubscription): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelBackupSubscription(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelBackupSubscription(message: ChannelBackupSubscription, bb: ByteBuffer): void {
}

export function decodeChannelBackupSubscription(binary: Uint8Array): ChannelBackupSubscription {
  return _decodeChannelBackupSubscription(wrapByteBuffer(binary));
}

function _decodeChannelBackupSubscription(bb: ByteBuffer): ChannelBackupSubscription {
  let message: ChannelBackupSubscription = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface VerifyChanBackupResponse {
}

export function encodeVerifyChanBackupResponse(message: VerifyChanBackupResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeVerifyChanBackupResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeVerifyChanBackupResponse(message: VerifyChanBackupResponse, bb: ByteBuffer): void {
}

export function decodeVerifyChanBackupResponse(binary: Uint8Array): VerifyChanBackupResponse {
  return _decodeVerifyChanBackupResponse(wrapByteBuffer(binary));
}

function _decodeVerifyChanBackupResponse(bb: ByteBuffer): VerifyChanBackupResponse {
  let message: VerifyChanBackupResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MacaroonPermission {
  entity?: string;
  action?: string;
}

export function encodeMacaroonPermission(message: MacaroonPermission): Uint8Array {
  let bb = popByteBuffer();
  _encodeMacaroonPermission(message, bb);
  return toUint8Array(bb);
}

function _encodeMacaroonPermission(message: MacaroonPermission, bb: ByteBuffer): void {
  // optional string entity = 1;
  let $entity = message.entity;
  if ($entity !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $entity);
  }

  // optional string action = 2;
  let $action = message.action;
  if ($action !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $action);
  }
}

export function decodeMacaroonPermission(binary: Uint8Array): MacaroonPermission {
  return _decodeMacaroonPermission(wrapByteBuffer(binary));
}

function _decodeMacaroonPermission(bb: ByteBuffer): MacaroonPermission {
  let message: MacaroonPermission = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string entity = 1;
      case 1: {
        message.entity = readString(bb, readVarint32(bb));
        break;
      }

      // optional string action = 2;
      case 2: {
        message.action = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BakeMacaroonRequest {
  permissions?: MacaroonPermission[];
  root_key_id?: Long;
  allow_external_permissions?: boolean;
}

export function encodeBakeMacaroonRequest(message: BakeMacaroonRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeBakeMacaroonRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeBakeMacaroonRequest(message: BakeMacaroonRequest, bb: ByteBuffer): void {
  // repeated MacaroonPermission permissions = 1;
  let array$permissions = message.permissions;
  if (array$permissions !== undefined) {
    for (let value of array$permissions) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeMacaroonPermission(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional uint64 root_key_id = 2;
  let $root_key_id = message.root_key_id;
  if ($root_key_id !== undefined) {
    writeVarint32(bb, 16);
    writeVarint64(bb, $root_key_id);
  }

  // optional bool allow_external_permissions = 3;
  let $allow_external_permissions = message.allow_external_permissions;
  if ($allow_external_permissions !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $allow_external_permissions ? 1 : 0);
  }
}

export function decodeBakeMacaroonRequest(binary: Uint8Array): BakeMacaroonRequest {
  return _decodeBakeMacaroonRequest(wrapByteBuffer(binary));
}

function _decodeBakeMacaroonRequest(bb: ByteBuffer): BakeMacaroonRequest {
  let message: BakeMacaroonRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated MacaroonPermission permissions = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.permissions || (message.permissions = []);
        values.push(_decodeMacaroonPermission(bb));
        bb.limit = limit;
        break;
      }

      // optional uint64 root_key_id = 2;
      case 2: {
        message.root_key_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bool allow_external_permissions = 3;
      case 3: {
        message.allow_external_permissions = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface BakeMacaroonResponse {
  macaroon?: string;
}

export function encodeBakeMacaroonResponse(message: BakeMacaroonResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeBakeMacaroonResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeBakeMacaroonResponse(message: BakeMacaroonResponse, bb: ByteBuffer): void {
  // optional string macaroon = 1;
  let $macaroon = message.macaroon;
  if ($macaroon !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $macaroon);
  }
}

export function decodeBakeMacaroonResponse(binary: Uint8Array): BakeMacaroonResponse {
  return _decodeBakeMacaroonResponse(wrapByteBuffer(binary));
}

function _decodeBakeMacaroonResponse(bb: ByteBuffer): BakeMacaroonResponse {
  let message: BakeMacaroonResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string macaroon = 1;
      case 1: {
        message.macaroon = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListMacaroonIDsRequest {
}

export function encodeListMacaroonIDsRequest(message: ListMacaroonIDsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListMacaroonIDsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListMacaroonIDsRequest(message: ListMacaroonIDsRequest, bb: ByteBuffer): void {
}

export function decodeListMacaroonIDsRequest(binary: Uint8Array): ListMacaroonIDsRequest {
  return _decodeListMacaroonIDsRequest(wrapByteBuffer(binary));
}

function _decodeListMacaroonIDsRequest(bb: ByteBuffer): ListMacaroonIDsRequest {
  let message: ListMacaroonIDsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListMacaroonIDsResponse {
  root_key_ids?: Long[];
}

export function encodeListMacaroonIDsResponse(message: ListMacaroonIDsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListMacaroonIDsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListMacaroonIDsResponse(message: ListMacaroonIDsResponse, bb: ByteBuffer): void {
  // repeated uint64 root_key_ids = 1;
  let array$root_key_ids = message.root_key_ids;
  if (array$root_key_ids !== undefined) {
    let packed = popByteBuffer();
    for (let value of array$root_key_ids) {
      writeVarint64(packed, value);
    }
    writeVarint32(bb, 10);
    writeVarint32(bb, packed.offset);
    writeByteBuffer(bb, packed);
    pushByteBuffer(packed);
  }
}

export function decodeListMacaroonIDsResponse(binary: Uint8Array): ListMacaroonIDsResponse {
  return _decodeListMacaroonIDsResponse(wrapByteBuffer(binary));
}

function _decodeListMacaroonIDsResponse(bb: ByteBuffer): ListMacaroonIDsResponse {
  let message: ListMacaroonIDsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated uint64 root_key_ids = 1;
      case 1: {
        let values = message.root_key_ids || (message.root_key_ids = []);
        if ((tag & 7) === 2) {
          let outerLimit = pushTemporaryLength(bb);
          while (!isAtEnd(bb)) {
            values.push(readVarint64(bb, /* unsigned */ true));
          }
          bb.limit = outerLimit;
        } else {
          values.push(readVarint64(bb, /* unsigned */ true));
        }
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeleteMacaroonIDRequest {
  root_key_id?: Long;
}

export function encodeDeleteMacaroonIDRequest(message: DeleteMacaroonIDRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeleteMacaroonIDRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeDeleteMacaroonIDRequest(message: DeleteMacaroonIDRequest, bb: ByteBuffer): void {
  // optional uint64 root_key_id = 1;
  let $root_key_id = message.root_key_id;
  if ($root_key_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $root_key_id);
  }
}

export function decodeDeleteMacaroonIDRequest(binary: Uint8Array): DeleteMacaroonIDRequest {
  return _decodeDeleteMacaroonIDRequest(wrapByteBuffer(binary));
}

function _decodeDeleteMacaroonIDRequest(bb: ByteBuffer): DeleteMacaroonIDRequest {
  let message: DeleteMacaroonIDRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 root_key_id = 1;
      case 1: {
        message.root_key_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface DeleteMacaroonIDResponse {
  deleted?: boolean;
}

export function encodeDeleteMacaroonIDResponse(message: DeleteMacaroonIDResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeDeleteMacaroonIDResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeDeleteMacaroonIDResponse(message: DeleteMacaroonIDResponse, bb: ByteBuffer): void {
  // optional bool deleted = 1;
  let $deleted = message.deleted;
  if ($deleted !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $deleted ? 1 : 0);
  }
}

export function decodeDeleteMacaroonIDResponse(binary: Uint8Array): DeleteMacaroonIDResponse {
  return _decodeDeleteMacaroonIDResponse(wrapByteBuffer(binary));
}

function _decodeDeleteMacaroonIDResponse(bb: ByteBuffer): DeleteMacaroonIDResponse {
  let message: DeleteMacaroonIDResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool deleted = 1;
      case 1: {
        message.deleted = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MacaroonPermissionList {
  permissions?: MacaroonPermission[];
}

export function encodeMacaroonPermissionList(message: MacaroonPermissionList): Uint8Array {
  let bb = popByteBuffer();
  _encodeMacaroonPermissionList(message, bb);
  return toUint8Array(bb);
}

function _encodeMacaroonPermissionList(message: MacaroonPermissionList, bb: ByteBuffer): void {
  // repeated MacaroonPermission permissions = 1;
  let array$permissions = message.permissions;
  if (array$permissions !== undefined) {
    for (let value of array$permissions) {
      writeVarint32(bb, 10);
      let nested = popByteBuffer();
      _encodeMacaroonPermission(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeMacaroonPermissionList(binary: Uint8Array): MacaroonPermissionList {
  return _decodeMacaroonPermissionList(wrapByteBuffer(binary));
}

function _decodeMacaroonPermissionList(bb: ByteBuffer): MacaroonPermissionList {
  let message: MacaroonPermissionList = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // repeated MacaroonPermission permissions = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        let values = message.permissions || (message.permissions = []);
        values.push(_decodeMacaroonPermission(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPermissionsRequest {
}

export function encodeListPermissionsRequest(message: ListPermissionsRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPermissionsRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeListPermissionsRequest(message: ListPermissionsRequest, bb: ByteBuffer): void {
}

export function decodeListPermissionsRequest(binary: Uint8Array): ListPermissionsRequest {
  return _decodeListPermissionsRequest(wrapByteBuffer(binary));
}

function _decodeListPermissionsRequest(bb: ByteBuffer): ListPermissionsRequest {
  let message: ListPermissionsRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ListPermissionsResponse {
  method_permissions?: { [key: string]: MacaroonPermissionList };
}

export function encodeListPermissionsResponse(message: ListPermissionsResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeListPermissionsResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeListPermissionsResponse(message: ListPermissionsResponse, bb: ByteBuffer): void {
  // optional map<string, MacaroonPermissionList> method_permissions = 1;
  let map$method_permissions = message.method_permissions;
  if (map$method_permissions !== undefined) {
    for (let key in map$method_permissions) {
      let nested = popByteBuffer();
      let value = map$method_permissions[key];
      writeVarint32(nested, 10);
      writeString(nested, key);
      writeVarint32(nested, 18);
      let nestedValue = popByteBuffer();
      _encodeMacaroonPermissionList(value, nestedValue);
      writeVarint32(nested, nestedValue.limit);
      writeByteBuffer(nested, nestedValue);
      pushByteBuffer(nestedValue);
      writeVarint32(bb, 10);
      writeVarint32(bb, nested.offset);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeListPermissionsResponse(binary: Uint8Array): ListPermissionsResponse {
  return _decodeListPermissionsResponse(wrapByteBuffer(binary));
}

function _decodeListPermissionsResponse(bb: ByteBuffer): ListPermissionsResponse {
  let message: ListPermissionsResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional map<string, MacaroonPermissionList> method_permissions = 1;
      case 1: {
        let values = message.method_permissions || (message.method_permissions = {});
        let outerLimit = pushTemporaryLength(bb);
        let key: string | undefined;
        let value: MacaroonPermissionList | undefined;
        end_of_entry: while (!isAtEnd(bb)) {
          let tag = readVarint32(bb);
          switch (tag >>> 3) {
            case 0:
              break end_of_entry;
            case 1: {
              key = readString(bb, readVarint32(bb));
              break;
            }
            case 2: {
              let valueLimit = pushTemporaryLength(bb);
              value = _decodeMacaroonPermissionList(bb);
              bb.limit = valueLimit;
              break;
            }
            default:
              skipUnknownField(bb, tag & 7);
          }
        }
        if (key === undefined || value === undefined)
          throw new Error("Invalid data for map: method_permissions");
        values[key] = value;
        bb.limit = outerLimit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Failure {
  code?: FailureCode;
  2?: reserved;
  channel_update?: ChannelUpdate;
  htlc_msat?: Long;
  onion_sha_256?: Uint8Array;
  cltv_expiry?: number;
  flags?: number;
  failure_source_index?: number;
  height?: number;
}

export function encodeFailure(message: Failure): Uint8Array {
  let bb = popByteBuffer();
  _encodeFailure(message, bb);
  return toUint8Array(bb);
}

function _encodeFailure(message: Failure, bb: ByteBuffer): void {
  // optional FailureCode code = 1;
  let $code = message.code;
  if ($code !== undefined) {
    writeVarint32(bb, 10);
    let nested = popByteBuffer();
    _encodeFailureCode($code, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional reserved 2 = 0;
  let $2 = message.2;
  if ($2 !== undefined) {
    writeVarint32(bb, 2);
    let nested = popByteBuffer();
    _encodereserved($2, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional ChannelUpdate channel_update = 3;
  let $channel_update = message.channel_update;
  if ($channel_update !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeChannelUpdate($channel_update, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional uint64 htlc_msat = 4;
  let $htlc_msat = message.htlc_msat;
  if ($htlc_msat !== undefined) {
    writeVarint32(bb, 32);
    writeVarint64(bb, $htlc_msat);
  }

  // optional bytes onion_sha_256 = 5;
  let $onion_sha_256 = message.onion_sha_256;
  if ($onion_sha_256 !== undefined) {
    writeVarint32(bb, 42);
    writeVarint32(bb, $onion_sha_256.length), writeBytes(bb, $onion_sha_256);
  }

  // optional uint32 cltv_expiry = 6;
  let $cltv_expiry = message.cltv_expiry;
  if ($cltv_expiry !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $cltv_expiry);
  }

  // optional uint32 flags = 7;
  let $flags = message.flags;
  if ($flags !== undefined) {
    writeVarint32(bb, 56);
    writeVarint32(bb, $flags);
  }

  // optional uint32 failure_source_index = 8;
  let $failure_source_index = message.failure_source_index;
  if ($failure_source_index !== undefined) {
    writeVarint32(bb, 64);
    writeVarint32(bb, $failure_source_index);
  }

  // optional uint32 height = 9;
  let $height = message.height;
  if ($height !== undefined) {
    writeVarint32(bb, 72);
    writeVarint32(bb, $height);
  }
}

export function decodeFailure(binary: Uint8Array): Failure {
  return _decodeFailure(wrapByteBuffer(binary));
}

function _decodeFailure(bb: ByteBuffer): Failure {
  let message: Failure = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional FailureCode code = 1;
      case 1: {
        let limit = pushTemporaryLength(bb);
        message.code = _decodeFailureCode(bb);
        bb.limit = limit;
        break;
      }

      // optional reserved 2 = 0;
      case 0: {
        let limit = pushTemporaryLength(bb);
        message.2 = _decodereserved(bb);
        bb.limit = limit;
        break;
      }

      // optional ChannelUpdate channel_update = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.channel_update = _decodeChannelUpdate(bb);
        bb.limit = limit;
        break;
      }

      // optional uint64 htlc_msat = 4;
      case 4: {
        message.htlc_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes onion_sha_256 = 5;
      case 5: {
        message.onion_sha_256 = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint32 cltv_expiry = 6;
      case 6: {
        message.cltv_expiry = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 flags = 7;
      case 7: {
        message.flags = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 failure_source_index = 8;
      case 8: {
        message.failure_source_index = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 height = 9;
      case 9: {
        message.height = readVarint32(bb) >>> 0;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface ChannelUpdate {
  signature?: Uint8Array;
  chain_hash?: Uint8Array;
  chan_id?: Long;
  timestamp?: number;
  message_flags?: number;
  channel_flags?: number;
  time_lock_delta?: number;
  htlc_minimum_msat?: Long;
  base_fee?: number;
  fee_rate?: number;
  htlc_maximum_msat?: Long;
  extra_opaque_data?: Uint8Array;
}

export function encodeChannelUpdate(message: ChannelUpdate): Uint8Array {
  let bb = popByteBuffer();
  _encodeChannelUpdate(message, bb);
  return toUint8Array(bb);
}

function _encodeChannelUpdate(message: ChannelUpdate, bb: ByteBuffer): void {
  // optional bytes signature = 1;
  let $signature = message.signature;
  if ($signature !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $signature.length), writeBytes(bb, $signature);
  }

  // optional bytes chain_hash = 2;
  let $chain_hash = message.chain_hash;
  if ($chain_hash !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $chain_hash.length), writeBytes(bb, $chain_hash);
  }

  // optional uint64 chan_id = 3;
  let $chan_id = message.chan_id;
  if ($chan_id !== undefined) {
    writeVarint32(bb, 24);
    writeVarint64(bb, $chan_id);
  }

  // optional uint32 timestamp = 4;
  let $timestamp = message.timestamp;
  if ($timestamp !== undefined) {
    writeVarint32(bb, 32);
    writeVarint32(bb, $timestamp);
  }

  // optional uint32 message_flags = 10;
  let $message_flags = message.message_flags;
  if ($message_flags !== undefined) {
    writeVarint32(bb, 80);
    writeVarint32(bb, $message_flags);
  }

  // optional uint32 channel_flags = 5;
  let $channel_flags = message.channel_flags;
  if ($channel_flags !== undefined) {
    writeVarint32(bb, 40);
    writeVarint32(bb, $channel_flags);
  }

  // optional uint32 time_lock_delta = 6;
  let $time_lock_delta = message.time_lock_delta;
  if ($time_lock_delta !== undefined) {
    writeVarint32(bb, 48);
    writeVarint32(bb, $time_lock_delta);
  }

  // optional uint64 htlc_minimum_msat = 7;
  let $htlc_minimum_msat = message.htlc_minimum_msat;
  if ($htlc_minimum_msat !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $htlc_minimum_msat);
  }

  // optional uint32 base_fee = 8;
  let $base_fee = message.base_fee;
  if ($base_fee !== undefined) {
    writeVarint32(bb, 64);
    writeVarint32(bb, $base_fee);
  }

  // optional uint32 fee_rate = 9;
  let $fee_rate = message.fee_rate;
  if ($fee_rate !== undefined) {
    writeVarint32(bb, 72);
    writeVarint32(bb, $fee_rate);
  }

  // optional uint64 htlc_maximum_msat = 11;
  let $htlc_maximum_msat = message.htlc_maximum_msat;
  if ($htlc_maximum_msat !== undefined) {
    writeVarint32(bb, 88);
    writeVarint64(bb, $htlc_maximum_msat);
  }

  // optional bytes extra_opaque_data = 12;
  let $extra_opaque_data = message.extra_opaque_data;
  if ($extra_opaque_data !== undefined) {
    writeVarint32(bb, 98);
    writeVarint32(bb, $extra_opaque_data.length), writeBytes(bb, $extra_opaque_data);
  }
}

export function decodeChannelUpdate(binary: Uint8Array): ChannelUpdate {
  return _decodeChannelUpdate(wrapByteBuffer(binary));
}

function _decodeChannelUpdate(bb: ByteBuffer): ChannelUpdate {
  let message: ChannelUpdate = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes signature = 1;
      case 1: {
        message.signature = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes chain_hash = 2;
      case 2: {
        message.chain_hash = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional uint64 chan_id = 3;
      case 3: {
        message.chan_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 timestamp = 4;
      case 4: {
        message.timestamp = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 message_flags = 10;
      case 10: {
        message.message_flags = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 channel_flags = 5;
      case 5: {
        message.channel_flags = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 time_lock_delta = 6;
      case 6: {
        message.time_lock_delta = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 htlc_minimum_msat = 7;
      case 7: {
        message.htlc_minimum_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional uint32 base_fee = 8;
      case 8: {
        message.base_fee = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint32 fee_rate = 9;
      case 9: {
        message.fee_rate = readVarint32(bb) >>> 0;
        break;
      }

      // optional uint64 htlc_maximum_msat = 11;
      case 11: {
        message.htlc_maximum_msat = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes extra_opaque_data = 12;
      case 12: {
        message.extra_opaque_data = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MacaroonId {
  nonce?: Uint8Array;
  storageId?: Uint8Array;
  ops?: Op[];
}

export function encodeMacaroonId(message: MacaroonId): Uint8Array {
  let bb = popByteBuffer();
  _encodeMacaroonId(message, bb);
  return toUint8Array(bb);
}

function _encodeMacaroonId(message: MacaroonId, bb: ByteBuffer): void {
  // optional bytes nonce = 1;
  let $nonce = message.nonce;
  if ($nonce !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $nonce.length), writeBytes(bb, $nonce);
  }

  // optional bytes storageId = 2;
  let $storageId = message.storageId;
  if ($storageId !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $storageId.length), writeBytes(bb, $storageId);
  }

  // repeated Op ops = 3;
  let array$ops = message.ops;
  if (array$ops !== undefined) {
    for (let value of array$ops) {
      writeVarint32(bb, 26);
      let nested = popByteBuffer();
      _encodeOp(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }
}

export function decodeMacaroonId(binary: Uint8Array): MacaroonId {
  return _decodeMacaroonId(wrapByteBuffer(binary));
}

function _decodeMacaroonId(bb: ByteBuffer): MacaroonId {
  let message: MacaroonId = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes nonce = 1;
      case 1: {
        message.nonce = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bytes storageId = 2;
      case 2: {
        message.storageId = readBytes(bb, readVarint32(bb));
        break;
      }

      // repeated Op ops = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        let values = message.ops || (message.ops = []);
        values.push(_decodeOp(bb));
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Op {
  entity?: string;
  actions?: string[];
}

export function encodeOp(message: Op): Uint8Array {
  let bb = popByteBuffer();
  _encodeOp(message, bb);
  return toUint8Array(bb);
}

function _encodeOp(message: Op, bb: ByteBuffer): void {
  // optional string entity = 1;
  let $entity = message.entity;
  if ($entity !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $entity);
  }

  // repeated string actions = 2;
  let array$actions = message.actions;
  if (array$actions !== undefined) {
    for (let value of array$actions) {
      writeVarint32(bb, 18);
      writeString(bb, value);
    }
  }
}

export function decodeOp(binary: Uint8Array): Op {
  return _decodeOp(wrapByteBuffer(binary));
}

function _decodeOp(bb: ByteBuffer): Op {
  let message: Op = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string entity = 1;
      case 1: {
        message.entity = readString(bb, readVarint32(bb));
        break;
      }

      // repeated string actions = 2;
      case 2: {
        let values = message.actions || (message.actions = []);
        values.push(readString(bb, readVarint32(bb)));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface CheckMacPermRequest {
  macaroon?: Uint8Array;
  permissions?: MacaroonPermission[];
  fullMethod?: string;
}

export function encodeCheckMacPermRequest(message: CheckMacPermRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeCheckMacPermRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeCheckMacPermRequest(message: CheckMacPermRequest, bb: ByteBuffer): void {
  // optional bytes macaroon = 1;
  let $macaroon = message.macaroon;
  if ($macaroon !== undefined) {
    writeVarint32(bb, 10);
    writeVarint32(bb, $macaroon.length), writeBytes(bb, $macaroon);
  }

  // repeated MacaroonPermission permissions = 2;
  let array$permissions = message.permissions;
  if (array$permissions !== undefined) {
    for (let value of array$permissions) {
      writeVarint32(bb, 18);
      let nested = popByteBuffer();
      _encodeMacaroonPermission(value, nested);
      writeVarint32(bb, nested.limit);
      writeByteBuffer(bb, nested);
      pushByteBuffer(nested);
    }
  }

  // optional string fullMethod = 3;
  let $fullMethod = message.fullMethod;
  if ($fullMethod !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $fullMethod);
  }
}

export function decodeCheckMacPermRequest(binary: Uint8Array): CheckMacPermRequest {
  return _decodeCheckMacPermRequest(wrapByteBuffer(binary));
}

function _decodeCheckMacPermRequest(bb: ByteBuffer): CheckMacPermRequest {
  let message: CheckMacPermRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bytes macaroon = 1;
      case 1: {
        message.macaroon = readBytes(bb, readVarint32(bb));
        break;
      }

      // repeated MacaroonPermission permissions = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        let values = message.permissions || (message.permissions = []);
        values.push(_decodeMacaroonPermission(bb));
        bb.limit = limit;
        break;
      }

      // optional string fullMethod = 3;
      case 3: {
        message.fullMethod = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface CheckMacPermResponse {
  valid?: boolean;
}

export function encodeCheckMacPermResponse(message: CheckMacPermResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeCheckMacPermResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeCheckMacPermResponse(message: CheckMacPermResponse, bb: ByteBuffer): void {
  // optional bool valid = 1;
  let $valid = message.valid;
  if ($valid !== undefined) {
    writeVarint32(bb, 8);
    writeByte(bb, $valid ? 1 : 0);
  }
}

export function decodeCheckMacPermResponse(binary: Uint8Array): CheckMacPermResponse {
  return _decodeCheckMacPermResponse(wrapByteBuffer(binary));
}

function _decodeCheckMacPermResponse(bb: ByteBuffer): CheckMacPermResponse {
  let message: CheckMacPermResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional bool valid = 1;
      case 1: {
        message.valid = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RPCMiddlewareRequest {
  request_id?: Long;
  raw_macaroon?: Uint8Array;
  custom_caveat_condition?: string;
  stream_auth?: StreamAuth;
  request?: RPCMessage;
  response?: RPCMessage;
  reg_complete?: boolean;
  msg_id?: Long;
}

export function encodeRPCMiddlewareRequest(message: RPCMiddlewareRequest): Uint8Array {
  let bb = popByteBuffer();
  _encodeRPCMiddlewareRequest(message, bb);
  return toUint8Array(bb);
}

function _encodeRPCMiddlewareRequest(message: RPCMiddlewareRequest, bb: ByteBuffer): void {
  // optional uint64 request_id = 1;
  let $request_id = message.request_id;
  if ($request_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $request_id);
  }

  // optional bytes raw_macaroon = 2;
  let $raw_macaroon = message.raw_macaroon;
  if ($raw_macaroon !== undefined) {
    writeVarint32(bb, 18);
    writeVarint32(bb, $raw_macaroon.length), writeBytes(bb, $raw_macaroon);
  }

  // optional string custom_caveat_condition = 3;
  let $custom_caveat_condition = message.custom_caveat_condition;
  if ($custom_caveat_condition !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $custom_caveat_condition);
  }

  // optional StreamAuth stream_auth = 4;
  let $stream_auth = message.stream_auth;
  if ($stream_auth !== undefined) {
    writeVarint32(bb, 34);
    let nested = popByteBuffer();
    _encodeStreamAuth($stream_auth, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional RPCMessage request = 5;
  let $request = message.request;
  if ($request !== undefined) {
    writeVarint32(bb, 42);
    let nested = popByteBuffer();
    _encodeRPCMessage($request, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional RPCMessage response = 6;
  let $response = message.response;
  if ($response !== undefined) {
    writeVarint32(bb, 50);
    let nested = popByteBuffer();
    _encodeRPCMessage($response, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional bool reg_complete = 8;
  let $reg_complete = message.reg_complete;
  if ($reg_complete !== undefined) {
    writeVarint32(bb, 64);
    writeByte(bb, $reg_complete ? 1 : 0);
  }

  // optional uint64 msg_id = 7;
  let $msg_id = message.msg_id;
  if ($msg_id !== undefined) {
    writeVarint32(bb, 56);
    writeVarint64(bb, $msg_id);
  }
}

export function decodeRPCMiddlewareRequest(binary: Uint8Array): RPCMiddlewareRequest {
  return _decodeRPCMiddlewareRequest(wrapByteBuffer(binary));
}

function _decodeRPCMiddlewareRequest(bb: ByteBuffer): RPCMiddlewareRequest {
  let message: RPCMiddlewareRequest = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 request_id = 1;
      case 1: {
        message.request_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional bytes raw_macaroon = 2;
      case 2: {
        message.raw_macaroon = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional string custom_caveat_condition = 3;
      case 3: {
        message.custom_caveat_condition = readString(bb, readVarint32(bb));
        break;
      }

      // optional StreamAuth stream_auth = 4;
      case 4: {
        let limit = pushTemporaryLength(bb);
        message.stream_auth = _decodeStreamAuth(bb);
        bb.limit = limit;
        break;
      }

      // optional RPCMessage request = 5;
      case 5: {
        let limit = pushTemporaryLength(bb);
        message.request = _decodeRPCMessage(bb);
        bb.limit = limit;
        break;
      }

      // optional RPCMessage response = 6;
      case 6: {
        let limit = pushTemporaryLength(bb);
        message.response = _decodeRPCMessage(bb);
        bb.limit = limit;
        break;
      }

      // optional bool reg_complete = 8;
      case 8: {
        message.reg_complete = !!readByte(bb);
        break;
      }

      // optional uint64 msg_id = 7;
      case 7: {
        message.msg_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface StreamAuth {
  method_full_uri?: string;
}

export function encodeStreamAuth(message: StreamAuth): Uint8Array {
  let bb = popByteBuffer();
  _encodeStreamAuth(message, bb);
  return toUint8Array(bb);
}

function _encodeStreamAuth(message: StreamAuth, bb: ByteBuffer): void {
  // optional string method_full_uri = 1;
  let $method_full_uri = message.method_full_uri;
  if ($method_full_uri !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $method_full_uri);
  }
}

export function decodeStreamAuth(binary: Uint8Array): StreamAuth {
  return _decodeStreamAuth(wrapByteBuffer(binary));
}

function _decodeStreamAuth(bb: ByteBuffer): StreamAuth {
  let message: StreamAuth = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string method_full_uri = 1;
      case 1: {
        message.method_full_uri = readString(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RPCMessage {
  method_full_uri?: string;
  stream_rpc?: boolean;
  type_name?: string;
  serialized?: Uint8Array;
  is_error?: boolean;
}

export function encodeRPCMessage(message: RPCMessage): Uint8Array {
  let bb = popByteBuffer();
  _encodeRPCMessage(message, bb);
  return toUint8Array(bb);
}

function _encodeRPCMessage(message: RPCMessage, bb: ByteBuffer): void {
  // optional string method_full_uri = 1;
  let $method_full_uri = message.method_full_uri;
  if ($method_full_uri !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $method_full_uri);
  }

  // optional bool stream_rpc = 2;
  let $stream_rpc = message.stream_rpc;
  if ($stream_rpc !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $stream_rpc ? 1 : 0);
  }

  // optional string type_name = 3;
  let $type_name = message.type_name;
  if ($type_name !== undefined) {
    writeVarint32(bb, 26);
    writeString(bb, $type_name);
  }

  // optional bytes serialized = 4;
  let $serialized = message.serialized;
  if ($serialized !== undefined) {
    writeVarint32(bb, 34);
    writeVarint32(bb, $serialized.length), writeBytes(bb, $serialized);
  }

  // optional bool is_error = 5;
  let $is_error = message.is_error;
  if ($is_error !== undefined) {
    writeVarint32(bb, 40);
    writeByte(bb, $is_error ? 1 : 0);
  }
}

export function decodeRPCMessage(binary: Uint8Array): RPCMessage {
  return _decodeRPCMessage(wrapByteBuffer(binary));
}

function _decodeRPCMessage(bb: ByteBuffer): RPCMessage {
  let message: RPCMessage = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string method_full_uri = 1;
      case 1: {
        message.method_full_uri = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool stream_rpc = 2;
      case 2: {
        message.stream_rpc = !!readByte(bb);
        break;
      }

      // optional string type_name = 3;
      case 3: {
        message.type_name = readString(bb, readVarint32(bb));
        break;
      }

      // optional bytes serialized = 4;
      case 4: {
        message.serialized = readBytes(bb, readVarint32(bb));
        break;
      }

      // optional bool is_error = 5;
      case 5: {
        message.is_error = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface RPCMiddlewareResponse {
  ref_msg_id?: Long;
  register?: MiddlewareRegistration;
  feedback?: InterceptFeedback;
}

export function encodeRPCMiddlewareResponse(message: RPCMiddlewareResponse): Uint8Array {
  let bb = popByteBuffer();
  _encodeRPCMiddlewareResponse(message, bb);
  return toUint8Array(bb);
}

function _encodeRPCMiddlewareResponse(message: RPCMiddlewareResponse, bb: ByteBuffer): void {
  // optional uint64 ref_msg_id = 1;
  let $ref_msg_id = message.ref_msg_id;
  if ($ref_msg_id !== undefined) {
    writeVarint32(bb, 8);
    writeVarint64(bb, $ref_msg_id);
  }

  // optional MiddlewareRegistration register = 2;
  let $register = message.register;
  if ($register !== undefined) {
    writeVarint32(bb, 18);
    let nested = popByteBuffer();
    _encodeMiddlewareRegistration($register, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }

  // optional InterceptFeedback feedback = 3;
  let $feedback = message.feedback;
  if ($feedback !== undefined) {
    writeVarint32(bb, 26);
    let nested = popByteBuffer();
    _encodeInterceptFeedback($feedback, nested);
    writeVarint32(bb, nested.limit);
    writeByteBuffer(bb, nested);
    pushByteBuffer(nested);
  }
}

export function decodeRPCMiddlewareResponse(binary: Uint8Array): RPCMiddlewareResponse {
  return _decodeRPCMiddlewareResponse(wrapByteBuffer(binary));
}

function _decodeRPCMiddlewareResponse(bb: ByteBuffer): RPCMiddlewareResponse {
  let message: RPCMiddlewareResponse = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional uint64 ref_msg_id = 1;
      case 1: {
        message.ref_msg_id = readVarint64(bb, /* unsigned */ true);
        break;
      }

      // optional MiddlewareRegistration register = 2;
      case 2: {
        let limit = pushTemporaryLength(bb);
        message.register = _decodeMiddlewareRegistration(bb);
        bb.limit = limit;
        break;
      }

      // optional InterceptFeedback feedback = 3;
      case 3: {
        let limit = pushTemporaryLength(bb);
        message.feedback = _decodeInterceptFeedback(bb);
        bb.limit = limit;
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface MiddlewareRegistration {
  middleware_name?: string;
  custom_macaroon_caveat_name?: string;
  read_only_mode?: boolean;
}

export function encodeMiddlewareRegistration(message: MiddlewareRegistration): Uint8Array {
  let bb = popByteBuffer();
  _encodeMiddlewareRegistration(message, bb);
  return toUint8Array(bb);
}

function _encodeMiddlewareRegistration(message: MiddlewareRegistration, bb: ByteBuffer): void {
  // optional string middleware_name = 1;
  let $middleware_name = message.middleware_name;
  if ($middleware_name !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $middleware_name);
  }

  // optional string custom_macaroon_caveat_name = 2;
  let $custom_macaroon_caveat_name = message.custom_macaroon_caveat_name;
  if ($custom_macaroon_caveat_name !== undefined) {
    writeVarint32(bb, 18);
    writeString(bb, $custom_macaroon_caveat_name);
  }

  // optional bool read_only_mode = 3;
  let $read_only_mode = message.read_only_mode;
  if ($read_only_mode !== undefined) {
    writeVarint32(bb, 24);
    writeByte(bb, $read_only_mode ? 1 : 0);
  }
}

export function decodeMiddlewareRegistration(binary: Uint8Array): MiddlewareRegistration {
  return _decodeMiddlewareRegistration(wrapByteBuffer(binary));
}

function _decodeMiddlewareRegistration(bb: ByteBuffer): MiddlewareRegistration {
  let message: MiddlewareRegistration = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string middleware_name = 1;
      case 1: {
        message.middleware_name = readString(bb, readVarint32(bb));
        break;
      }

      // optional string custom_macaroon_caveat_name = 2;
      case 2: {
        message.custom_macaroon_caveat_name = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool read_only_mode = 3;
      case 3: {
        message.read_only_mode = !!readByte(bb);
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface InterceptFeedback {
  error?: string;
  replace_response?: boolean;
  replacement_serialized?: Uint8Array;
}

export function encodeInterceptFeedback(message: InterceptFeedback): Uint8Array {
  let bb = popByteBuffer();
  _encodeInterceptFeedback(message, bb);
  return toUint8Array(bb);
}

function _encodeInterceptFeedback(message: InterceptFeedback, bb: ByteBuffer): void {
  // optional string error = 1;
  let $error = message.error;
  if ($error !== undefined) {
    writeVarint32(bb, 10);
    writeString(bb, $error);
  }

  // optional bool replace_response = 2;
  let $replace_response = message.replace_response;
  if ($replace_response !== undefined) {
    writeVarint32(bb, 16);
    writeByte(bb, $replace_response ? 1 : 0);
  }

  // optional bytes replacement_serialized = 3;
  let $replacement_serialized = message.replacement_serialized;
  if ($replacement_serialized !== undefined) {
    writeVarint32(bb, 26);
    writeVarint32(bb, $replacement_serialized.length), writeBytes(bb, $replacement_serialized);
  }
}

export function decodeInterceptFeedback(binary: Uint8Array): InterceptFeedback {
  return _decodeInterceptFeedback(wrapByteBuffer(binary));
}

function _decodeInterceptFeedback(bb: ByteBuffer): InterceptFeedback {
  let message: InterceptFeedback = {} as any;

  end_of_message: while (!isAtEnd(bb)) {
    let tag = readVarint32(bb);

    switch (tag >>> 3) {
      case 0:
        break end_of_message;

      // optional string error = 1;
      case 1: {
        message.error = readString(bb, readVarint32(bb));
        break;
      }

      // optional bool replace_response = 2;
      case 2: {
        message.replace_response = !!readByte(bb);
        break;
      }

      // optional bytes replacement_serialized = 3;
      case 3: {
        message.replacement_serialized = readBytes(bb, readVarint32(bb));
        break;
      }

      default:
        skipUnknownField(bb, tag & 7);
    }
  }

  return message;
}

export interface Long {
  low: number;
  high: number;
  unsigned: boolean;
}

interface ByteBuffer {
  bytes: Uint8Array;
  offset: number;
  limit: number;
}

function pushTemporaryLength(bb: ByteBuffer): number {
  let length = readVarint32(bb);
  let limit = bb.limit;
  bb.limit = bb.offset + length;
  return limit;
}

function skipUnknownField(bb: ByteBuffer, type: number): void {
  switch (type) {
    case 0: while (readByte(bb) & 0x80) { } break;
    case 2: skip(bb, readVarint32(bb)); break;
    case 5: skip(bb, 4); break;
    case 1: skip(bb, 8); break;
    default: throw new Error("Unimplemented type: " + type);
  }
}

function stringToLong(value: string): Long {
  return {
    low: value.charCodeAt(0) | (value.charCodeAt(1) << 16),
    high: value.charCodeAt(2) | (value.charCodeAt(3) << 16),
    unsigned: false,
  };
}

function longToString(value: Long): string {
  let low = value.low;
  let high = value.high;
  return String.fromCharCode(
    low & 0xFFFF,
    low >>> 16,
    high & 0xFFFF,
    high >>> 16);
}

// The code below was modified from https://github.com/protobufjs/bytebuffer.js
// which is under the Apache License 2.0.

let f32 = new Float32Array(1);
let f32_u8 = new Uint8Array(f32.buffer);

let f64 = new Float64Array(1);
let f64_u8 = new Uint8Array(f64.buffer);

function intToLong(value: number): Long {
  value |= 0;
  return {
    low: value,
    high: value >> 31,
    unsigned: value >= 0,
  };
}

let bbStack: ByteBuffer[] = [];

function popByteBuffer(): ByteBuffer {
  const bb = bbStack.pop();
  if (!bb) return { bytes: new Uint8Array(64), offset: 0, limit: 0 };
  bb.offset = bb.limit = 0;
  return bb;
}

function pushByteBuffer(bb: ByteBuffer): void {
  bbStack.push(bb);
}

function wrapByteBuffer(bytes: Uint8Array): ByteBuffer {
  return { bytes, offset: 0, limit: bytes.length };
}

function toUint8Array(bb: ByteBuffer): Uint8Array {
  let bytes = bb.bytes;
  let limit = bb.limit;
  return bytes.length === limit ? bytes : bytes.subarray(0, limit);
}

function skip(bb: ByteBuffer, offset: number): void {
  if (bb.offset + offset > bb.limit) {
    throw new Error('Skip past limit');
  }
  bb.offset += offset;
}

function isAtEnd(bb: ByteBuffer): boolean {
  return bb.offset >= bb.limit;
}

function grow(bb: ByteBuffer, count: number): number {
  let bytes = bb.bytes;
  let offset = bb.offset;
  let limit = bb.limit;
  let finalOffset = offset + count;
  if (finalOffset > bytes.length) {
    let newBytes = new Uint8Array(finalOffset * 2);
    newBytes.set(bytes);
    bb.bytes = newBytes;
  }
  bb.offset = finalOffset;
  if (finalOffset > limit) {
    bb.limit = finalOffset;
  }
  return offset;
}

function advance(bb: ByteBuffer, count: number): number {
  let offset = bb.offset;
  if (offset + count > bb.limit) {
    throw new Error('Read past limit');
  }
  bb.offset += count;
  return offset;
}

function readBytes(bb: ByteBuffer, count: number): Uint8Array {
  let offset = advance(bb, count);
  return bb.bytes.subarray(offset, offset + count);
}

function writeBytes(bb: ByteBuffer, buffer: Uint8Array): void {
  let offset = grow(bb, buffer.length);
  bb.bytes.set(buffer, offset);
}

function readString(bb: ByteBuffer, count: number): string {
  // Sadly a hand-coded UTF8 decoder is much faster than subarray+TextDecoder in V8
  let offset = advance(bb, count);
  let fromCharCode = String.fromCharCode;
  let bytes = bb.bytes;
  let invalid = '\uFFFD';
  let text = '';

  for (let i = 0; i < count; i++) {
    let c1 = bytes[i + offset], c2: number, c3: number, c4: number, c: number;

    // 1 byte
    if ((c1 & 0x80) === 0) {
      text += fromCharCode(c1);
    }

    // 2 bytes
    else if ((c1 & 0xE0) === 0xC0) {
      if (i + 1 >= count) text += invalid;
      else {
        c2 = bytes[i + offset + 1];
        if ((c2 & 0xC0) !== 0x80) text += invalid;
        else {
          c = ((c1 & 0x1F) << 6) | (c2 & 0x3F);
          if (c < 0x80) text += invalid;
          else {
            text += fromCharCode(c);
            i++;
          }
        }
      }
    }

    // 3 bytes
    else if ((c1 & 0xF0) == 0xE0) {
      if (i + 2 >= count) text += invalid;
      else {
        c2 = bytes[i + offset + 1];
        c3 = bytes[i + offset + 2];
        if (((c2 | (c3 << 8)) & 0xC0C0) !== 0x8080) text += invalid;
        else {
          c = ((c1 & 0x0F) << 12) | ((c2 & 0x3F) << 6) | (c3 & 0x3F);
          if (c < 0x0800 || (c >= 0xD800 && c <= 0xDFFF)) text += invalid;
          else {
            text += fromCharCode(c);
            i += 2;
          }
        }
      }
    }

    // 4 bytes
    else if ((c1 & 0xF8) == 0xF0) {
      if (i + 3 >= count) text += invalid;
      else {
        c2 = bytes[i + offset + 1];
        c3 = bytes[i + offset + 2];
        c4 = bytes[i + offset + 3];
        if (((c2 | (c3 << 8) | (c4 << 16)) & 0xC0C0C0) !== 0x808080) text += invalid;
        else {
          c = ((c1 & 0x07) << 0x12) | ((c2 & 0x3F) << 0x0C) | ((c3 & 0x3F) << 0x06) | (c4 & 0x3F);
          if (c < 0x10000 || c > 0x10FFFF) text += invalid;
          else {
            c -= 0x10000;
            text += fromCharCode((c >> 10) + 0xD800, (c & 0x3FF) + 0xDC00);
            i += 3;
          }
        }
      }
    }

    else text += invalid;
  }

  return text;
}

function writeString(bb: ByteBuffer, text: string): void {
  // Sadly a hand-coded UTF8 encoder is much faster than TextEncoder+set in V8
  let n = text.length;
  let byteCount = 0;

  // Write the byte count first
  for (let i = 0; i < n; i++) {
    let c = text.charCodeAt(i);
    if (c >= 0xD800 && c <= 0xDBFF && i + 1 < n) {
      c = (c << 10) + text.charCodeAt(++i) - 0x35FDC00;
    }
    byteCount += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
  }
  writeVarint32(bb, byteCount);

  let offset = grow(bb, byteCount);
  let bytes = bb.bytes;

  // Then write the bytes
  for (let i = 0; i < n; i++) {
    let c = text.charCodeAt(i);
    if (c >= 0xD800 && c <= 0xDBFF && i + 1 < n) {
      c = (c << 10) + text.charCodeAt(++i) - 0x35FDC00;
    }
    if (c < 0x80) {
      bytes[offset++] = c;
    } else {
      if (c < 0x800) {
        bytes[offset++] = ((c >> 6) & 0x1F) | 0xC0;
      } else {
        if (c < 0x10000) {
          bytes[offset++] = ((c >> 12) & 0x0F) | 0xE0;
        } else {
          bytes[offset++] = ((c >> 18) & 0x07) | 0xF0;
          bytes[offset++] = ((c >> 12) & 0x3F) | 0x80;
        }
        bytes[offset++] = ((c >> 6) & 0x3F) | 0x80;
      }
      bytes[offset++] = (c & 0x3F) | 0x80;
    }
  }
}

function writeByteBuffer(bb: ByteBuffer, buffer: ByteBuffer): void {
  let offset = grow(bb, buffer.limit);
  let from = bb.bytes;
  let to = buffer.bytes;

  // This for loop is much faster than subarray+set on V8
  for (let i = 0, n = buffer.limit; i < n; i++) {
    from[i + offset] = to[i];
  }
}

function readByte(bb: ByteBuffer): number {
  return bb.bytes[advance(bb, 1)];
}

function writeByte(bb: ByteBuffer, value: number): void {
  let offset = grow(bb, 1);
  bb.bytes[offset] = value;
}

function readFloat(bb: ByteBuffer): number {
  let offset = advance(bb, 4);
  let bytes = bb.bytes;

  // Manual copying is much faster than subarray+set in V8
  f32_u8[0] = bytes[offset++];
  f32_u8[1] = bytes[offset++];
  f32_u8[2] = bytes[offset++];
  f32_u8[3] = bytes[offset++];
  return f32[0];
}

function writeFloat(bb: ByteBuffer, value: number): void {
  let offset = grow(bb, 4);
  let bytes = bb.bytes;
  f32[0] = value;

  // Manual copying is much faster than subarray+set in V8
  bytes[offset++] = f32_u8[0];
  bytes[offset++] = f32_u8[1];
  bytes[offset++] = f32_u8[2];
  bytes[offset++] = f32_u8[3];
}

function readDouble(bb: ByteBuffer): number {
  let offset = advance(bb, 8);
  let bytes = bb.bytes;

  // Manual copying is much faster than subarray+set in V8
  f64_u8[0] = bytes[offset++];
  f64_u8[1] = bytes[offset++];
  f64_u8[2] = bytes[offset++];
  f64_u8[3] = bytes[offset++];
  f64_u8[4] = bytes[offset++];
  f64_u8[5] = bytes[offset++];
  f64_u8[6] = bytes[offset++];
  f64_u8[7] = bytes[offset++];
  return f64[0];
}

function writeDouble(bb: ByteBuffer, value: number): void {
  let offset = grow(bb, 8);
  let bytes = bb.bytes;
  f64[0] = value;

  // Manual copying is much faster than subarray+set in V8
  bytes[offset++] = f64_u8[0];
  bytes[offset++] = f64_u8[1];
  bytes[offset++] = f64_u8[2];
  bytes[offset++] = f64_u8[3];
  bytes[offset++] = f64_u8[4];
  bytes[offset++] = f64_u8[5];
  bytes[offset++] = f64_u8[6];
  bytes[offset++] = f64_u8[7];
}

function readInt32(bb: ByteBuffer): number {
  let offset = advance(bb, 4);
  let bytes = bb.bytes;
  return (
    bytes[offset] |
    (bytes[offset + 1] << 8) |
    (bytes[offset + 2] << 16) |
    (bytes[offset + 3] << 24)
  );
}

function writeInt32(bb: ByteBuffer, value: number): void {
  let offset = grow(bb, 4);
  let bytes = bb.bytes;
  bytes[offset] = value;
  bytes[offset + 1] = value >> 8;
  bytes[offset + 2] = value >> 16;
  bytes[offset + 3] = value >> 24;
}

function readInt64(bb: ByteBuffer, unsigned: boolean): Long {
  return {
    low: readInt32(bb),
    high: readInt32(bb),
    unsigned,
  };
}

function writeInt64(bb: ByteBuffer, value: Long): void {
  writeInt32(bb, value.low);
  writeInt32(bb, value.high);
}

function readVarint32(bb: ByteBuffer): number {
  let c = 0;
  let value = 0;
  let b: number;
  do {
    b = readByte(bb);
    if (c < 32) value |= (b & 0x7F) << c;
    c += 7;
  } while (b & 0x80);
  return value;
}

function writeVarint32(bb: ByteBuffer, value: number): void {
  value >>>= 0;
  while (value >= 0x80) {
    writeByte(bb, (value & 0x7f) | 0x80);
    value >>>= 7;
  }
  writeByte(bb, value);
}

function readVarint64(bb: ByteBuffer, unsigned: boolean): Long {
  let part0 = 0;
  let part1 = 0;
  let part2 = 0;
  let b: number;

  b = readByte(bb); part0 = (b & 0x7F); if (b & 0x80) {
    b = readByte(bb); part0 |= (b & 0x7F) << 7; if (b & 0x80) {
      b = readByte(bb); part0 |= (b & 0x7F) << 14; if (b & 0x80) {
        b = readByte(bb); part0 |= (b & 0x7F) << 21; if (b & 0x80) {

          b = readByte(bb); part1 = (b & 0x7F); if (b & 0x80) {
            b = readByte(bb); part1 |= (b & 0x7F) << 7; if (b & 0x80) {
              b = readByte(bb); part1 |= (b & 0x7F) << 14; if (b & 0x80) {
                b = readByte(bb); part1 |= (b & 0x7F) << 21; if (b & 0x80) {

                  b = readByte(bb); part2 = (b & 0x7F); if (b & 0x80) {
                    b = readByte(bb); part2 |= (b & 0x7F) << 7;
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  return {
    low: part0 | (part1 << 28),
    high: (part1 >>> 4) | (part2 << 24),
    unsigned,
  };
}

function writeVarint64(bb: ByteBuffer, value: Long): void {
  let part0 = value.low >>> 0;
  let part1 = ((value.low >>> 28) | (value.high << 4)) >>> 0;
  let part2 = value.high >>> 24;

  // ref: src/google/protobuf/io/coded_stream.cc
  let size =
    part2 === 0 ?
      part1 === 0 ?
        part0 < 1 << 14 ?
          part0 < 1 << 7 ? 1 : 2 :
          part0 < 1 << 21 ? 3 : 4 :
        part1 < 1 << 14 ?
          part1 < 1 << 7 ? 5 : 6 :
          part1 < 1 << 21 ? 7 : 8 :
      part2 < 1 << 7 ? 9 : 10;

  let offset = grow(bb, size);
  let bytes = bb.bytes;

  switch (size) {
    case 10: bytes[offset + 9] = (part2 >>> 7) & 0x01;
    case 9: bytes[offset + 8] = size !== 9 ? part2 | 0x80 : part2 & 0x7F;
    case 8: bytes[offset + 7] = size !== 8 ? (part1 >>> 21) | 0x80 : (part1 >>> 21) & 0x7F;
    case 7: bytes[offset + 6] = size !== 7 ? (part1 >>> 14) | 0x80 : (part1 >>> 14) & 0x7F;
    case 6: bytes[offset + 5] = size !== 6 ? (part1 >>> 7) | 0x80 : (part1 >>> 7) & 0x7F;
    case 5: bytes[offset + 4] = size !== 5 ? part1 | 0x80 : part1 & 0x7F;
    case 4: bytes[offset + 3] = size !== 4 ? (part0 >>> 21) | 0x80 : (part0 >>> 21) & 0x7F;
    case 3: bytes[offset + 2] = size !== 3 ? (part0 >>> 14) | 0x80 : (part0 >>> 14) & 0x7F;
    case 2: bytes[offset + 1] = size !== 2 ? (part0 >>> 7) | 0x80 : (part0 >>> 7) & 0x7F;
    case 1: bytes[offset] = size !== 1 ? part0 | 0x80 : part0 & 0x7F;
  }
}

function readVarint32ZigZag(bb: ByteBuffer): number {
  let value = readVarint32(bb);

  // ref: src/google/protobuf/wire_format_lite.h
  return (value >>> 1) ^ -(value & 1);
}

function writeVarint32ZigZag(bb: ByteBuffer, value: number): void {
  // ref: src/google/protobuf/wire_format_lite.h
  writeVarint32(bb, (value << 1) ^ (value >> 31));
}

function readVarint64ZigZag(bb: ByteBuffer): Long {
  let value = readVarint64(bb, /* unsigned */ false);
  let low = value.low;
  let high = value.high;
  let flip = -(low & 1);

  // ref: src/google/protobuf/wire_format_lite.h
  return {
    low: ((low >>> 1) | (high << 31)) ^ flip,
    high: (high >>> 1) ^ flip,
    unsigned: false,
  };
}

function writeVarint64ZigZag(bb: ByteBuffer, value: Long): void {
  let low = value.low;
  let high = value.high;
  let flip = high >> 31;

  // ref: src/google/protobuf/wire_format_lite.h
  writeVarint64(bb, {
    low: (low << 1) ^ flip,
    high: ((high << 1) | (low >>> 31)) ^ flip,
    unsigned: false,
  });
}
