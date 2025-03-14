const axios = require("axios")
const FormData = require("form-data")

console.log("process.env.AI_BASE_URL", process.env.AI_BASE_URL)
const instance = axios.create({
  baseURL: process.env.AI_BASE_URL,
  timeout: 60_000 * 2,
  headers: {
    "Content-Type": "multipart/form-data",
  },
})

async function getAgents() {
  const ret = await instance.get("/agents")

  return ret.data
}

async function sendMsgToAgent({ message }) {
  const { agents } = await getAgents()

  const linkAgent = agents.find(agent => agent.name === "link-eliza")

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
  return ret.data
}

module.exports = {
  sendMsgToAgent,
}
