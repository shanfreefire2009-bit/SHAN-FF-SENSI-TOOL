(() => {
  "use strict";
  const STORAGE_KEY = "shan-ff-sensi-local-v1";
  const fields = ["General","Red Dot","2x Scope","4x Scope","Sniper Scope","Free Look"];
  const brands = ["Samsung","Xiaomi","Redmi","Infinix","Tecno"];
  const $ = id => document.getElementById(id);
  const clone = obj => JSON.parse(JSON.stringify(obj));
  let profiles = clone(window.DEFAULT_PROFILES || {});
  let localOverrides = {};

  try { localOverrides = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch (_) {}
  function mergedProfiles() {
    const merged = clone(profiles);
    Object.entries(localOverrides).forEach(([brand, models]) => {
      merged[brand] ||= {};
      Object.entries(models).forEach(([model, values]) => merged[brand][model] = values);
    });
    return merged;
  }
  function toast(message) {
    const el = $("toast"); el.textContent = message; el.classList.add("show");
    clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function renderBrands() {
    $("brandSelect").value = "";
    $("modelSelect").innerHTML = '<option value="">Choose a brand first</option>';
    $("modelSelect").disabled = true;
    hideResult();
  }
  function hideResult() {
    $("result").classList.add("hidden"); $("emptyState").classList.remove("hidden");
  }
  function showResult(brand, model) {
    const values = mergedProfiles()[brand]?.[model];
    if (!values) { hideResult(); return; }
    $("emptyState").classList.add("hidden"); $("result").classList.remove("hidden");
    $("deviceName").textContent = model;
    $("settingsGrid").innerHTML = "";
    fields.forEach(field => {
      const card = document.createElement("div"); card.className = "setting";
      const label = document.createElement("span"); label.textContent = field;
      const value = document.createElement("strong"); value.textContent = values[field] ?? "—";
      card.append(label, value); $("settingsGrid").append(card);
    });
    $("copyAll").dataset.brand = brand; $("copyAll").dataset.model = model;
  }
  $("brandSelect").addEventListener("change", event => {
    const brand = event.target.value, models = mergedProfiles()[brand] || {};
    $("modelSelect").innerHTML = '<option value="">Choose a model</option>';
    Object.keys(models).sort().forEach(model => {
      const option = document.createElement("option"); option.value = model; option.textContent = model;
      $("modelSelect").append(option);
    });
    $("modelSelect").disabled = !brand; hideResult();
  });
  $("modelSelect").addEventListener("change", event => {
    if (event.target.value) showResult($("brandSelect").value, event.target.value);
    else hideResult();
  });
  $("copyAll").addEventListener("click", async () => {
    const {brand, model} = $("copyAll").dataset;
    const values = mergedProfiles()[brand]?.[model]; if (!values) return;
    const text = [`SHAN FF SENSI TOOL`, `Phone: ${model}`, ...fields.map(f => `${f}: ${values[f] ?? "—"}`)].join("\n");
    try { await navigator.clipboard.writeText(text); toast("All sensitivity values copied!"); }
    catch (_) { toast("Copy not supported here. Please select the values manually."); }
  });
  $("copyLink").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(location.href); toast("Page link copied!"); }
    catch (_) { toast("Copy not supported in this browser."); }
  });

  function openAdmin() {
    $("adminModal").classList.remove("hidden"); renderAdminFields();
    $("adminModel").value = ""; $("adminMessage").textContent = "";
  }
  function closeAdmin() { $("adminModal").classList.add("hidden"); }
  function renderAdminFields() {
    $("adminValues").innerHTML = "";
    fields.forEach((field, i) => {
      const wrap = document.createElement("div"), label = document.createElement("label"), input = document.createElement("input");
      label.htmlFor = "adminValue" + i; label.textContent = field.toUpperCase();
      input.id = "adminValue" + i; input.type = "number"; input.min = "0"; input.max = "200"; input.step = "1";
      input.placeholder = "0–200"; input.required = true; wrap.append(label, input); $("adminValues").append(wrap);
    });
  }
  $("adminToggle").addEventListener("click", openAdmin);
  $("closeAdmin").addEventListener("click", closeAdmin);
  $("adminModal").addEventListener("click", e => { if (e.target === $("adminModal")) closeAdmin(); });
  $("saveProfile").addEventListener("click", () => {
    const brand = $("adminBrand").value, model = $("adminModel").value.trim();
    if (!model) { $("adminMessage").textContent = "Enter a phone model name."; return; }
    const values = {};
    for (let i=0; i<fields.length; i++) {
      const value = Number($("adminValue"+i).value);
      if ($("adminValue"+i).value === "" || !Number.isInteger(value) || value < 0 || value > 200) {
        $("adminMessage").textContent = "Enter whole numbers from 0 to 200 for every setting."; return;
      }
      values[fields[i]] = value;
    }
    localOverrides[brand] ||= {}; localOverrides[brand][model] = values;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(localOverrides)); }
    catch (_) { $("adminMessage").textContent = "Could not save in this browser."; return; }
    $("adminMessage").textContent = "Saved on this device. Visitors will not see this change until phones.js is updated and republished.";
    const selectedBrand = $("brandSelect").value;
    if (selectedBrand === brand) {
      const option = document.createElement("option"); option.value = model; option.textContent = model;
      $("modelSelect").append(option); $("modelSelect").value = model; showResult(brand, model);
    }
  });
  $("resetLocal").addEventListener("click", () => {
    if (!confirm("Remove all local admin changes from this browser?")) return;
    localOverrides = {}; localStorage.removeItem(STORAGE_KEY); renderBrands();
    $("adminMessage").textContent = "Local changes reset. Default phones.js data restored.";
  });
  $("year").textContent = new Date().getFullYear();
  renderBrands();
})(); 
