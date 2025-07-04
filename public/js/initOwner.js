/* global bootstrap */

// Network configuration presets
const networkConfigs = {
  regtest: {
    bitcoindIndex: "regtest.lnfi.network:50001",
    bitcoindPass: "lnfi_pass12GA",
    bitcoindRpcHost: "regtest.lnfi.network",
    bitcoindRpcPort: "18443",
    bitcoindUser: "lnfi_user",
    bitcoindZmqBlock: "tcp://regtest.lnfi.network:28334",
    bitcoindZmqRawTx: "tcp://regtest.lnfi.network:28335",
    network: "regtest",
    nostrRelays: ["wss://relay01.lnfi.network", "wss://relay02.lnfi.network"],
    officialLndPeer: "027d2f1be71dc24c60b15070489d4ef274dd6aac236d02c67c76d6935defba56a6",
    officialLndPeerHost: "regtest.lnfi.network:9735",
    officialNostrPubKey: "npub1me48869w43j30cfry9ayz9dsdl4gj54xppgk9krrv7g6hsq7psuqp3yusn",
    officialRgbPeer: "031eb3863cfab3a41dcc5107df4eecc4a1fb118c2a71618b33e0a073d10fb3f10b",
    officialRgbPeerHost: "regtest.lnfi.network:9736",
    officialUniverseServer: "regtest.lnfi.network:10009",
    priceOracle: "bridge-oracle.lnfi.network",
    rgbProxy: "rpc://regtest.lnfi.network:5000/json-rpc",
  },
  testnet: {
    bitcoindIndex: "testnet.lnfi.network:50001",
    bitcoindPass: "lnfi_pass12GA",
    bitcoindRpcHost: "testnet.lnfi.network",
    bitcoindRpcPort: "18332",
    bitcoindUser: "lnfi_user",
    bitcoindZmqBlock: "tcp://testnet.lnfi.network:28334",
    bitcoindZmqRawTx: "tcp://testnet.lnfi.network:28335",
    network: "testnet",
    nostrRelays: ["wss://relay01.lnfi.network", "wss://relay02.lnfi.network"],
    officialLndPeer: "027d2f1be71dc24c60b15070489d4ef274dd6aac236d02c67c76d6935defba56a6",
    officialLndPeerHost: "testnet.lnfi.network:9735",
    officialNostrPubKey: "npub1me48869w43j30cfry9ayz9dsdl4gj54xppgk9krrv7g6hsq7psuqp3yusn",
    officialRgbPeer: "031eb3863cfab3a41dcc5107df4eecc4a1fb118c2a71618b33e0a073d10fb3f10b",
    officialRgbPeerHost: "testnet.lnfi.network:9736",
    officialUniverseServer: "testnet.lnfi.network:10009",
    priceOracle: "bridge-oracle.lnfi.network",
    rgbProxy: "rpc://testnet.lnfi.network:5000/json-rpc",
  },
  mainnet: {
    bitcoindIndex: "mainnet.lnfi.network:50001",
    bitcoindPass: "lnfi_pass12GA",
    bitcoindRpcHost: "mainnet.lnfi.network",
    bitcoindRpcPort: "8332",
    bitcoindUser: "lnfi_user",
    bitcoindZmqBlock: "tcp://mainnet.lnfi.network:28334",
    bitcoindZmqRawTx: "tcp://mainnet.lnfi.network:28335",
    network: "mainnet",
    nostrRelays: ["wss://relay01.lnfi.network", "wss://relay02.lnfi.network"],
    officialLndPeer: "027d2f1be71dc24c60b15070489d4ef274dd6aac236d02c67c76d6935defba56a6",
    officialLndPeerHost: "mainnet.lnfi.network:9735",
    officialNostrPubKey: "npub1me48869w43j30cfry9ayz9dsdl4gj54xppgk9krrv7g6hsq7psuqp3yusn",
    officialRgbPeer: "031eb3863cfab3a41dcc5107df4eecc4a1fb118c2a71618b33e0a073d10fb3f10b",
    officialRgbPeerHost: "mainnet.lnfi.network:9736",
    officialUniverseServer: "mainnet.lnfi.network:10009",
    priceOracle: "bridge-oracle.lnfi.network",
    rgbProxy: "rpc://mainnet.lnfi.network:5000/json-rpc",
  },
}

// Field display name mapping
const fieldLabels = {
  bitcoindIndex: "Bitcoind Index",
  bitcoindPass: "Bitcoind Password",
  bitcoindRpcHost: "Bitcoind RPC Host",
  bitcoindRpcPort: "Bitcoind RPC Port",
  bitcoindUser: "Bitcoind User",
  bitcoindZmqBlock: "Bitcoind ZMQ Block",
  bitcoindZmqRawTx: "Bitcoind ZMQ Raw TX",
  network: "Network",
  nostrRelays: "Nostr Relays",
  officialLndPeer: "Official LND Peer",
  officialLndPeerHost: "Official LND Peer Host",
  officialNostrPubKey: "Official Nostr PubKey",
  officialRgbPeer: "Official RGB Peer",
  officialRgbPeerHost: "Official RGB Peer Host",
  officialUniverseServer: "Official Universe Server",
  priceOracle: "Price Oracle",
  rgbProxy: "RGB Proxy",
}

// Show error modal
function showErrorModal(message) {
  const errorModalBody = document.getElementById("errorModalBody")
  errorModalBody.textContent = message
  if (typeof bootstrap !== "undefined") {
    const errorModal = new bootstrap.Modal(document.getElementById("errorModal"))
    errorModal.show()
  }
  else {
    console.error("Error:", message)
  }
}

// Show success modal
function showSuccessModal(message) {
  const successModalBody = document.getElementById("successModalBody")
  successModalBody.textContent = message
  if (typeof bootstrap !== "undefined") {
    const successModal = new bootstrap.Modal(document.getElementById("successModal"))
    successModal.show()
  }
  else {
    console.log("Success:", message)
  }
}

// Status determination function
function getStatusClass(value) {
  const strValue = String(value).toLowerCase()
  if (strValue === "true" || strValue === "running" || strValue === "active" || strValue === "online") {
    return { class: "status-success", icon: "fas fa-check-circle" }
  }
  else if (strValue === "false" || strValue === "stopped" || strValue === "inactive" || strValue === "offline") {
    return { class: "status-error", icon: "fas fa-times-circle" }
  }
  else if (strValue.includes("pending") || strValue.includes("waiting")) {
    return { class: "status-warning", icon: "fas fa-clock" }
  }
  return { class: "", icon: "fas fa-info-circle" }
}

// Get system information
async function getInfo() {
  const mainContent = document.getElementById("main-content")

  // Show loading state
  mainContent.innerHTML = "<div class=\"text-center\"><div class=\"loading\"></div>Loading information...</div>"

  try {
    const res = await fetch("/api/lnd/info").then(res => res.json())

    if (res.code === 200) {
      if (res.data) {
        const { owner, settings } = res.data

        // If both owner and settings exist, show configured view
        if (owner && settings) {
          renderConfiguredView(res.data, settings)
        }
        // If missing owner or settings, show configuration form
        else {
          renderConfigurationForm(res.data)
        }
      }
    }
    else if (res.code === 500 && res.message === "Please init the wallet or init owner first") {
      // If wallet/owner not initialized, show configuration form
      renderConfigurationForm({})
    }
    else {
      mainContent.innerHTML = "<div class=\"alert alert-danger\"><i class=\"fas fa-exclamation-triangle\"></i> Failed to load information</div>"
    }
  }
  catch (error) {
    console.error("Failed to get info:", error)
    mainContent.innerHTML = "<div class=\"alert alert-danger\"><i class=\"fas fa-exclamation-triangle\"></i> Network error occurred</div>"
  }
}

// Render configured view (when both owner and settings exist)
function renderConfiguredView(basicData, settings) {
  const mainContent = document.getElementById("main-content")
  const networkType = settings.network || "regtest"

  const html = `
    <!-- Basic Information Section -->
    <div class="info-section">
      <div class="info-title">
        <i class="fas fa-server"></i>
        System Information
      </div>
      <ul class="list-group">
        ${renderBasicInfoList(basicData)}
      </ul>
    </div>

    <!-- Advanced Configuration Section -->
    <div class="info-section">
      <div class="info-title">
        <i class="fas fa-cogs"></i>
        Configuration Settings
        <span class="network-indicator network-${networkType}">${networkType}</span>
      </div>
      <ul class="list-group">
        ${renderSettingsList(settings)}
      </ul>
    </div>
  `

  mainContent.innerHTML = html
}

// Render configuration form (when owner or settings missing)
function renderConfigurationForm(basicData) {
  const mainContent = document.getElementById("main-content")

  const html = `
    <div class="info-section">
      <div class="info-title">
        <i class="fas fa-cog"></i>
        Initial Configuration
      </div>
      <form class="needs-validation" novalidate id="configForm" autocomplete="off">
        <!-- Owner Configuration -->
        <div class="config-group">
          <h6><i class="fas fa-user"></i> Owner Configuration</h6>
          <div class="mb-3">
            <label for="owner" class="form-label">Owner Address</label>
            <input type="text" class="form-control" id="owner" name="owner" required
                   placeholder="Enter owner address" value="${basicData?.owner || ""}">
            <div class="valid-feedback">
              <i class="fas fa-check"></i> Looks good!
            </div>
            <div class="invalid-feedback">
              <i class="fas fa-times"></i> Please provide a valid owner address.
            </div>
          </div>
        </div>

        <!-- Network Configuration -->
        <div class="config-group mt-3">
          <h6><i class="fas fa-network-wired"></i> Network Configuration</h6>
          <div class="mb-3">
            <label for="network" class="form-label">Network Type</label>
            <select class="form-select" id="network" name="network" required onchange="updateConfigFields()">
              <option value="regtest">Regtest</option>
              <option value="testnet">Testnet</option>
              <option value="mainnet">Mainnet</option>
            </select>
            <div class="valid-feedback">
              <i class="fas fa-check"></i> Network type selected!
            </div>
            <div class="invalid-feedback">
              <i class="fas fa-times"></i> Please select network type.
            </div>
          </div>
        </div>

        <!-- Dynamic Configuration Fields -->
        <div id="config-fields-container"></div>
        
        <div class="row mb-3 mt-4 d-flex justify-content-center">
          <button type="submit" id="btn_config_submit" class="btn btn-primary" style="width:250px">
            <i class="fas fa-save"></i> Save Complete Configuration
          </button>
        </div>
      </form>
    </div>
  `

  mainContent.innerHTML = html

  // Initialize configuration fields
  updateConfigFields()
}

// Render basic information list
function renderBasicInfoList(data) {
  let html = ""
  const excludeKeys = ["settings"]

  for (const key in data) {
    if (excludeKeys.includes(key))
      continue

    const value = data[key]
    const status = getStatusClass(value)

    let valueHtml = `<span class="info-value ${status.class}">
      <i class="${status.icon} status-icon"></i>${value}
    </span>`

    if (key === "manageUrl") {
      valueHtml = `<span class="info-value">
        <a href="${value}" class="info-link" target="_self">
          <i class="fas fa-external-link-alt status-icon"></i>Click to manage
        </a>
      </span>`
    }

    html += `
      <li class="list-group-item">
        <div class="info-key">${key}:</div>
        <div class="info-value-container">${valueHtml}</div>
      </li>
    `
  }
  return html
}

// Render settings list
function renderSettingsList(settings) {
  let html = ""
  for (const key in settings) {
    const value = Array.isArray(settings[key]) ? settings[key].join(", ") : settings[key]
    const label = fieldLabels[key] || key

    html += `
      <li class="list-group-item">
        <div class="info-key">${label}:</div>
        <div class="info-value-container">
          <span class="info-value">${value}</span>
        </div>
      </li>
    `
  }
  return html
}

// Update configuration fields
function updateConfigFields() {
  const networkSelect = document.getElementById("network")
  const container = document.getElementById("config-fields-container")

  if (!networkSelect || !container)
    return

  const selectedNetwork = networkSelect.value
  const config = networkConfigs[selectedNetwork]

  if (!config)
    return

  let fieldsHtml = "<div class=\"config-grid\">"

  // Group fields by category
  const groups = {
    "Bitcoin Configuration": ["bitcoindRpcHost", "bitcoindRpcPort", "bitcoindUser", "bitcoindPass", "bitcoindIndex", "bitcoindZmqBlock", "bitcoindZmqRawTx"],
    "LND Configuration": ["officialLndPeer", "officialLndPeerHost", "officialUniverseServer"],
    "RGB Configuration": ["officialRgbPeer", "officialRgbPeerHost", "rgbProxy"],
    "Nostr Configuration": ["officialNostrPubKey", "nostrRelays"],
    "Other Configuration": ["priceOracle"],
  }

  for (const groupName in groups) {
    fieldsHtml += `<div class="config-group">`
    fieldsHtml += `<h6><i class="fas fa-cog"></i> ${groupName}</h6>`

    groups[groupName].forEach((key) => {
      if (config[key] !== undefined) {
        const label = fieldLabels[key] || key
        const value = Array.isArray(config[key]) ? config[key].join(",") : config[key]

        fieldsHtml += `
                    <div class="mb-3">
                        <label for="${key}" class="form-label">${label}</label>
                        <input type="text" class="form-control" id="${key}" name="${key}" 
                               value="${value}" required>
                        <div class="valid-feedback">
                            <i class="fas fa-check"></i> Configuration correct!
                        </div>
                        <div class="invalid-feedback">
                            <i class="fas fa-times"></i> Please enter ${label}.
                        </div>
                    </div>
                `
      }
    })

    fieldsHtml += `</div>`
  }

  fieldsHtml += "</div>"
  container.innerHTML = fieldsHtml
}

// Handle configuration form submission
async function handleConfigFormSubmit(event) {
  event.preventDefault()
  const form = document.getElementById("configForm")
  const submitBtn = document.getElementById("btn_config_submit")

  if (!form.checkValidity()) {
    event.stopPropagation()
    form.classList.add("was-validated")
    return
  }

  form.classList.add("was-validated")
  submitBtn.setAttribute("disabled", "disabled")
  submitBtn.innerHTML = "<div class=\"loading\"></div>Saving..."

  const formData = new FormData(form)
  const myHeaders = new Headers()
  myHeaders.append("Content-Type", "application/json")

  // Extract owner
  const owner = formData.get("owner")

  // Build settings object (exclude owner)
  const settings = {}
  for (const [key, value] of formData.entries()) {
    if (key === "owner")
      continue

    if (key === "nostrRelays") {
      // Handle comma-separated array
      settings[key] = value.split(",").map(item => item.trim()).filter(item => item)
    }
    else {
      settings[key] = value
    }
  }

  const raw = JSON.stringify({
    owner,
    settings,
  })

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow",
  }

  try {
    const response = await fetch("/api/lnd/initOwner", requestOptions)
    const result = await response.json()

    if (result.code === 200) {
      await getInfo()
      showSuccessModal("Complete configuration saved successfully!")
    }
    else {
      showErrorModal(result.message || "Configuration failed")
    }
  }
  catch (error) {
    console.error("Network error:", error)
    showErrorModal("Network error occurred")
  }
  finally {
    submitBtn.removeAttribute("disabled")
    submitBtn.innerHTML = "<i class=\"fas fa-save\"></i> Save Complete Configuration"
  }
}

// Page initialization
document.addEventListener("DOMContentLoaded", async () => {
  // Get information
  await getInfo()

  // Bind form submission events (using event delegation)
  document.addEventListener("submit", (event) => {
    if (event.target.id === "configForm") {
      handleConfigFormSubmit(event)
    }
  })
})
