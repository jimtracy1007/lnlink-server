const axios = require("axios")
const FormData = require("form-data")

console.log("process.env.AI_BASE_URL", process.env.AI_BASE_URL)
const instance = axios.create({
  baseURL: process.env.AI_BASE_URL,
  timeout: 30_000,
  headers: {
    "Content-Type": "multipart/form-data",
  },
})

async function getAgents() {
  const ret = await instance.get("/agents")
  console.log("🚀 ~ getAgents ~ ret:", ret)

  return ret.data
}

async function sendMsgToAgent({ message }) {
  const { agents } = await getAgents()

  const linkAgent = agents.find(agent => agent.name === "link-eliza")
  console.log("🚀 ~ sendMsgToAgent ~ linkAgent:", linkAgent)

  const formData = new FormData()
  formData.append("text", message)
  formData.append("user", "user")

  const ret = await instance.post(
    `/${linkAgent.id}/message`,
    formData,
    {
      headers: {
        ...formData.getHeaders(),
      },
    },
  )
  console.log("🚀 ~ sendMsgToAgent ~ ret:", ret)
  return ret.data
}

module.exports = {
  sendMsgToAgent,
}
