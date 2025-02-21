function onGlobalUnhandledRejection() {
  process.on("unhandledRejection", (reason, promise) => {
    console.error("Unhandled Rejection at:", promise, "reason:", reason)
  })
}
function onGlobalErr() {
  onGlobalUnhandledRejection()
}
module.exports = onGlobalErr
