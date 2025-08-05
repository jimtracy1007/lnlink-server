function sendResponse(res, code, message, data) {
  const response = {
    code,
    message,
    data,
  }
  res.json(response)
}
module.exports = {
  sendResponse,
}
