/* const crypto = require("crypto");
const secret = crypto.randomBytes(32);
const hash = crypto
  .createHash("sha256")
  .update(new Uint8Array(secret))
  .digest("hex");
console.log("🚀 ~ hash:", hash); */
//03e005537225e0d100961992b2ec36a28bdaa25bd79641fbb8b407a7cd1ed0c843@4odr6e2gdg7nhhl4vq6wl4usdni7hrbmxrvogeaaul53bjs54uimusad.onion:9735
// console.log(BigInt(`0xae027d1760650e90`));
function parseShortChannelId(shortChannelId) {
  const blockHeight = parseInt(shortChannelId.slice(0, 6), 16);
  const txIndex = parseInt(shortChannelId.slice(6, 10), 16);
  const outputIndex = parseInt(shortChannelId.slice(10, 16), 16);
  return `${blockHeight}:${txIndex}:${outputIndex}`;
}

// 示例
const shortChannelId = "82af6e718b607ca4";
console.log(parseShortChannelId(shortChannelId));
