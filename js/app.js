//JSON TARIF ONGKIR COD
const tarif = {"Yoka":"10000","Waena":"10000","Weref":"10000","Argapura":"10000","Expo":"10000","Pd Bulan":"10000","Abepura":"10000","Kotaraja":"10000","Skyline":"10000","Entrop":"10000",
     "Nafri":"10000","Hamadi":"10000","Polimak":"10000","Abe pantai":"10000","Pelabuhan":"10000","Gajah Putih":"10000","Youtefa":"10000","Aryoko":"15000","Ampera":"15000","Harapan":"15000",
	 "Hawai":"15000","Sentani":"15000","Holtekam":"15000","Koya Barat":"20000","Jl A Yani":"15000","Jl Percetakan":"15000","APO":"15000","Deplat kanan":"15000","SPN":"15000","DOK 2":"15000",
	 "DOK 4":"15000","DOK 5":"15000","DOK 7":"15000","DOK 8":"15000","DOK 9":"20000","Yapis":"15000","RINDAM":"20000","Koya Timur":"20000","Koya Koso":"25000","Jb Kuning":"20000",
	 "Kehiran":"20000","Angkasa":"20000","Base G":"20000","Pasir 2":"20000","Doyo":"20000","Kompi E":"25000","Brimob":"25000","Arso Kota":"30000","Arso 1":"30000","Arso 2":"30000",
	 "Arso 6":"30000","Arso 7":"30000","Arso Swakarsa":"30000","Pir 1":"30000","Pir 2":"30000","Arso 3":"30000","Arso 4":"30000","Arso 5":"30000","Arso 8":"30000","Arso 9":"30000","Arso 10":"30000",
	 "Arso 11":"30000","Arso 12":"30000","Arso 13":"30000","Arso 14":"30000","Bate":"30000"
}
// ====================== state handler
  const body = document.body;
  const main = document.querySelector("main");
  const prev = {...appState.layout};
  const classMap = {
  layout: {mode: body,step: body,type: main},
  popup: {type: main}
};
function resetClasses(prev) {
  for (const group in classMap) {
    for (const key in classMap[group]) {
      const el = classMap[group][key];
      const value = prev[group][key];
      if (value && el) el.classList.remove(value);
    }
  }
}
function stateHandler(payload) {
  const prev = structuredClone(appState); // lebih aman dari spread
  if (payload.layout) {Object.assign(appState.layout, payload.layout);}
  if (payload.popup) {Object.assign(appState.popup, payload.popup);}
  resetClasses(prev);
  const { mode, step, type } = appState.layout;
  if (mode) body.classList.add(mode);
  if (step) body.classList.add(step);
  if (type && main) main.classList.add(type);
  if (appState.popup.type && main) {main.classList.add(appState.popup.type);}
}
		 function renderTodaySell(response) {
		     const list = response?.data?.listSell || [];
			 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
			 let rows = list.length? list.map((it, i) => `<tr>
			 <td>${i + 1}</td><td>${it.item || "-"}</td><td>${idr(it.harga)}</td><td>${it.qty || 0}</td><td>${idr(it.total)}</td>
        </tr>`).join(""): `<tr><td colspan="5" style="text-align:center">Tidak ada data</td></tr>`;
		el.innerHTML = `
		<thead><tr><th>No</th><th>Item</th><th>Harga</th><th>Qty</th><th>Jumlah</th></tr></thead>
		<tbody>${rows}</tbody>`;
		}
function renderCodList(response) {
  const list = response?.data?.summary?.codList || [];
  const el = document.querySelector('[data-render="trxList"]');
  if (!el) return;

  el.innerHTML = list.map(it => `
    <li class="item-card">
      <p>
        <sup class="nota">${it.nota}</sup> 
        <b>${it.nama}</b>
      </p>
      <small>
        <span>Tujuan: <b class="tujuan">${it.tujuan}</b></span>
        <span>Tagihan: <b class="tagihan">${number(it.tagihan)}</b></span>
        <span>Status: <b class="status">${it.status}</b></span>
      </small>
    </li>
  `).join("");
}
function renderNewstockList(response) {
		     const list = response?.data?.stokBaru || [];
			 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
			 let rows = list.length? list.map((it, i) => `<tr>
          <td>${i + 1}</td><td>${it.sku}</td><td>${it.item}</td><td>${it.qty}</td><td>${idr(it.harga)}</td></tr>`).
		  join(""): `<tr><td colspan="5" style="text-align:center">Tidak ada stok baru</td></tr>`;
		  el.innerHTML = `
		      <thead><tr><th>No</th><th>SKU</th><th>Item</th><th>Qty</th><th>Harga</th></tr></thead>
			  <tbody>${rows}</tbody>`;
		}
function renderSoldstock(response) {
		     const list = response?.data?.soldOut || [];
			 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
			 let rows = list.length? list.map((it, i) => `<tr><td>${i + 1}</td><td>${it.sku}</td><td>${it.item}</td></tr>`).join(""):
			 `<tr><td colspan="3" style="text-align:center">Tidak ada stok kosong</td></tr>`;
			el.innerHTML = `<table>
			    <thead><tr><th>No</th><th>SKU</th><th>Item</th></tr></thead>
				<tbody>${rows}</tbody>
			 </table>`;
		 }
function renderSummaryKas(response) {
		 const s = response?.data?.summary;
		 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
		 // data kosong → biarin kosong (kena :empty)
		 //if (!s) {el.innerHTML = ""; return;}
		 const rows = [
		     ["Pemasukan", s.flowSum?.all_in],
			 ["Pengeluaran", s.flowSum?.all_out],
			 ["Penjualan", s.allSum?.all_sell],
			 ["Belanja", s.allSum?.all_buy],
			 ["Laba", s.allSum?.all_laba],
			 ["Modal", s.allSum?.all_modal],
			 ].map((r, i) => `<tr>
			     <td>${i + 1}</td>
				 <td>${r[0]}</td>
				 <td>${idr(r[1])}</td>
			</tr>`).join("");
			el.innerHTML = `<thead>
			    <tr><th>No</th><th>Rincian</th><th>Jumlah</th></tr>
				</thead>
				<tbody>${rows}</tbody>
				<tfoot><tr>
				    <th>💵</th><th>Total</th><th>${idr(s.flowSum?.saldo)}</th></tr>
				</tfoot>`;
}
function renderSaldoList(response) {
			     const saldo = response?.data?.summary?.saldoList || {};
				 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
				 let total = 0;
				 const rows = Object.entries(saldo).filter(([k]) => k !== "Total").map(([k, v], i) => {
				 const val = Number(v || 0);
				 total += val;return `<tr><td>${i + 1}</td><td>${k}</td><td>${idr(val)}</td></tr>`;}).join("");
				 el.innerHTML = `<table>
				 <thead><tr><th>No</th><th>Akun</th><th>Saldo</th></tr></thead>
				 <tbody>${rows}</tbody>
				 <tfoot><tr><th>💵</th><th>Total</th><th>${idr(total)}</th></tr></tfoot>
			 </table>`;
			 }
			 
function renderWalletList(response) {
			     const wallet = response?.data?.summary?.walletList || {};
				 const el = document.querySelector('[data-render="kas"]'); if (!el) return;
				 let total = 0;
				 const rows = Object.entries(wallet).filter(([k]) => k !== "Total").map(([k, v], i) => {
				 const val = Number(v || 0);
				 total += val;return `<tr><td>${i + 1}</td><td>${k}</td><td>${val}</td></tr>`;}).join("");
				el.innerHTML = `<table>
				 <thead><tr><th>No</th><th>Akun</th><th>No Rek</th></tr></thead>
				 <tbody>${rows}</tbody>
			 </table>`;
			 }
//------------------- list config trx
const popupConfig = {
sku: {
  getData: (keyword) => {if (keyword) fetchSku(keyword); return MOCK_SKU_LIST;},
  filter: (it, keyword) => {
    return (it.sku.toLowerCase().includes(keyword) || it.item.toLowerCase().includes(keyword));
  },
  dataset: it => ({
    sku: it.sku,item: it.item,
    harga: it.harga ?? 0,modal: it.modal ?? 0,
    stok: it.stok ?? 0
  }),
  template: it => `
    <p><sup>${it.sku}</sup> <b>${it.item}</b></p>
    <small>
      <span>Harga: <b>${number(it.harga ?? 0)}</b></span>
      <span>Modal: <b>${number(it.modal ?? 0)}</b></span>
      <span>Stok: <b class="${Number(it.stok) <= 0 ? "soldout" : ""}">
        ${number(it.stok ?? 0)}
      </b></span>
    </small>`
},
  tarif: {getData: () => Object.entries(tarif),
    filter: ([lokasi], keyword) =>lokasi.toLowerCase().includes(keyword),
    dataset: ([lokasi, harga]) => ({lokasi,harga}),
    template: ([lokasi, harga]) => `<p><b>${lokasi}</b></p>
      <small>Ongkir: <b>${idr(harga)}</b></small>`
  }
};
// -----------------------RENDER LIST POPUP
function renderList(type, keyword = "") {
  keyword = String(keyword || "").toLowerCase();
  const config = popupConfig[type]; if (!config) return;
  DOM.render.innerHTML = "";
  const data = config.getData();
  const filtered = data.filter(it => config.filter(it, keyword));
  filtered.forEach(it => {const li = document.createElement("li");
    li.className = type === "sku" ? "skuItem" : "tarifItem";
    const dataObj = config.dataset(it);
    Object.entries(dataObj).forEach(([key, val]) => {li.dataset[key] = val;});
    li.innerHTML = config.template(it);
    DOM.render.appendChild(li);
  });
}
// ----------------------- FETCH sku
let debounceTimer;
let lastKeyword = "";
function fetchSku(keyword) {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(async () => {
    lastKeyword = keyword;
    showLoader(true);
    try {
      const res = await fetch(`${URL_KAMU}?q=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      if (keyword !== lastKeyword) return; // cegah ketukar
      MOCK_SKU_LIST = data;
      renderList("sku", keyword);
    } catch (err) {
      console.error(err);
      MOCK_SKU_LIST = [];
      renderList("sku", keyword);
    }
    showLoader(false);
  }, 300);
}
//-------------open popup router
function popupRouter(type, keyword = "") {
  if (["sku", "tarif"].includes(type)) {return renderList(type, keyword);}
  if (["sell", "closingcod"].includes(type)) {
    const map = {
      closingcod: () => renderCodList(LOCAL_DATA),
      sell: () => renderTodaySell(LOCAL_DATA),
      saldo: () => renderSaldoList(LOCAL_DATA)
    };
    return map[type]?.();
  }
}
//---------------------------------------------------- listener pencarian tarif / sku
document.addEventListener("input", function(e) {
  const input = e.target.closest(".searchItem"); if (!input) return;
  const keyword = input.value;
  const type = appState.popup?.type; if (!type) return;
  popupRouter(type, keyword);
});
function setNewRow(skuData) {
  const template = document.querySelector("template");
  const clone = template.content.cloneNode(true);
  const itemSet = clone.querySelector(".rowTemplate");
  itemSet.dataset.id = skuData.sku;
  itemSet.querySelector(".sku").textContent = skuData.sku;
  itemSet.querySelector(".item").textContent = skuData.item;
  itemSet.querySelector(".inputHarga").value = skuData.harga;
  itemSet.querySelector(".qtyValue").textContent = 1;
  itemSet.querySelector(".qtyText").textContent = 1;
  itemSet.querySelector(".priceText").textContent = "Rp" + skuData.harga.toLocaleString();
  itemSet.querySelector(".sumText").textContent = "Rp" + skuData.harga.toLocaleString();
  const container = DOM.items;
  container.appendChild(clone);
  const count = container.querySelectorAll(".rowTemplate").length;
  const noItems = container.querySelector(".noItems");
  if (noItems) {
    if (count > 0) {noItems.style.display = "none";} 
	else {noItems.style.display = "block";}
  }; updateSummary();
}
// --------------------- select sku list
function onSelectSKU(skuCode) {
  const skuData = MOCK_SKU_LIST.find(s => s.sku === skuCode);
  if (!skuData) return;
  const exists = appState.items.some(it => it.sku === skuCode);
  if (exists) { removeRowBySku(skuCode); updateSummary();
    const el = document.querySelector(`.skuItem[data-sku="${skuCode}"]`);
    if (el) el.classList.remove("active");
  } else { setNewRow(skuData); updateSummary();
    const el = document.querySelector(`.skuItem[data-sku="${skuCode}"]`);
    if (el) el.classList.add("active");
  }
}
//=============================
function setDelBtn() {
  const btnChange = document.querySelector('[data-set="change"]');
  const isActive = btnChange.classList.toggle("active");
  document.querySelectorAll('[data-set="delete"]').forEach(el => {el.classList.toggle("show", isActive);});
  btnChange.textContent = isActive ? "Selesai" : "Ubah";
}
function removeWithEffect(el) {
  el.classList.add("removing");
  el.addEventListener("transitionend", () => {el.remove();}, { once: true });
}
function deleteRow(itemSet) {
  itemSet.classList.add("removing");
  itemSet.addEventListener("transitionend", () => {
    itemSet.remove(); updateSummary();
  }, { once: true });
}
function removeRowBySku(skuCode) {
  const row = document.querySelector(`.rowTemplate[data-sku="${skuCode}"]`);
  if (!row) return;
  deleteRow(row);
}
function setQty(itemSet, isInc) {
  const qtyEl = itemSet.querySelector(".qtyValue");
  let qty = parseInt(qtyEl.textContent, 10);
  qty = isInc ? qty + 1 : Math.max(1, qty - 1);
  qtyEl.textContent = qty;
  const harga = parseInt(itemSet.querySelector(".inputHarga").value, 10);
  itemSet.querySelector(".qtyText").textContent = qty;
  itemSet.querySelector(".sumText").textContent = "Rp" + (harga * qty).toLocaleString();
  updateSummary();
}
//---------------------------------------------------- set item
function manageItem(set, itemSet) {
  switch (set) {
    case "change":setDelBtn(itemSet);break;
    case "delete":deleteRow(itemSet);break;
    case "dec":setQty(itemSet, false);break;
    case "inc":setQty(itemSet, true);break;
    case "openSku":openTrxPopup("sku");break;
    case "closeSku":closeTrxPopup(); renderGrand();break;
    case "cancelSku":closeTrxPopup();break;
  }
}
// -------- instant render onclick sku
function getPcs() {
		const item = document.getElementById("itemVal").textContent
		const qty = document.getElementById("qtyVal").textContent
		document.getElementById("itm").textContent=item;
		document.getElementById("allItem").textContent=item;
		document.getElementById("allQty").textContent=qty;
}
//----------------------------------------------------listener klik item di list sku
document.addEventListener("click", function(e) {
  const el = e.target.closest(".skuItem");
  if (!el || !mode) return;
  const skuData = {
    sku: el.dataset.sku, item: el.dataset.item,
    harga: Number(el.dataset.harga), modal: Number(el.dataset.modal),
    stok: Number(el.dataset.stok)
  }
	setNewRow(skuData);
    onSelectSKU(el.dataset.sku);
    el.classList.toggle("active");// apply
	getPcs();
	collectItems();
});
// ------------------ listener list khusus closing COD
document.addEventListener("click", function(e) {
  const el = e.target.closest('.item-card');
  if (!el) return;
    el.classList.toggle("active");// apply
	calcCod();
    const cod = appState.cod;
	document.getElementById("itm").textContent = cod.toSkip.length;
	document.getElementById("toSkip").textContent = cod.toSkip
	document.querySelector(".grandTotal strong").textContent = idr(cod.disetor)
});
//----------------------------------------------------listener input harga
document.addEventListener("input", function(e) {
  if (!e.target.matches(".inputHarga")) return;
  const itemSet = e.target.closest(".rowTemplate");
  const harga = parseInt(e.target.value, 10) || 0;
  const qty = parseInt(itemSet.querySelector(".qtyValue").textContent, 10);
  itemSet.querySelector(".priceText").textContent = "Rp" + harga.toLocaleString();
  itemSet.querySelector(".sumText").textContent = "Rp" + (harga * qty).toLocaleString();
   updateSummary();
});
//---------------------------------------------------- listener set item
document.addEventListener("click", function(e) {
  const btn = e.target.closest("[data-set]"); if (!btn) return;
  const set = btn.dataset.set;
  const type = btn.dataset.type;
  const itemSet = btn.closest(".rowTemplate");
  manageItem(set, itemSet);
});
// ------------- render suggest TARIF list
function renderSuggestTarif(keyword = "", tarifData = {}, container) {
  if (!container) return;
  const key = keyword.toLowerCase();
  const results = Object.entries(tarifData).filter(([zona]) => zona.toLowerCase().includes(key)).slice(0, 10);
  if (!results.length) {container.innerHTML = `<div class="suggest-empty">Tidak ditemukan</div>`; return;
  }
  container.innerHTML = results.map(([zona, tarif]) => `
    <div class="suggest-item" data-zona="${zona}" data-tarif="${tarif}">
      <span class="zona">${zona}</span>
      <span class="tarif">${Number(tarif).toLocaleString()}</span>
    </div>
  `).join("");
}
// ------------- listener input zona Tarif - INPUT (search)
document.addEventListener("input", (e) => {
  const el = e.target.closest('[data-field="tujuan"]'); if (!el) return;
  const wrap = el.closest(".tarif-wrap");
  const box = wrap.querySelector(".suggest-box");
  renderSuggestTarif(el.value, tarif, box);
});
// -------------- listener klik suggest list - CLICK (select item)
document.addEventListener("click", (e) => {
  const item = e.target.closest(".suggest-item"); if (!item) return;
  const wrap = item.closest(".tarif-wrap");
  const input = wrap.querySelector('[data-field="tujuan"]');
  const zona = item.dataset.zona;
  const nominal = item.dataset.tarif;
  input.value = zona;
  const payload = {zona,tarif: Number(nominal)};
  const t = payload.tarif
  document.querySelector('[data-fee="tarif"]').value=t
  input.dispatchEvent(new CustomEvent("tarif:selected", {
    detail: payload,
    bubbles: true
  }));
  item.parentElement.innerHTML = "";
});
//-------------open popup trx
const popTitle = {
  sku: "Daftar SKU ",
  tarif: "Daftar Tarif COD",
  closingcod: "Daftar COD aktif",
  openSell: "Penjualan hari ini "
};
function renderListTitle() {
  const tipe = appState.popup.type
  const titleEl = document.querySelector('[data-title="trxList"]');
  if (titleEl && popTitle[tipe]) {titleEl.innerHTML = popTitle[tipe];}
}
function listFocus() {
  const el = document.querySelector('[data-render="trxList"]'); if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus();
}
function openTrxPopup(type) {
  const popup = document.querySelector('[data-trx="popup"]');
  appState.popup = { open: true, type };
  popup.classList.add("active");
  popupRouter(type);
  renderListTitle();
  listFocus();
}
//-------------tutup popup trx
function closeTrxPopup() {
  const popup = document.querySelector('[data-trx="popup"]');
  const search = popup?.querySelector(".popSearch");
  popup?.classList.remove("active");
  appState.popup = { open: false, type: null }; if (search) search.value = "";
  document.querySelector("main").classList.remove("openSku")
  if (mode === "item") {document.querySelector(".spacer").classList.remove("hide");}
  //console.log("formData: ", appState.formData)
}
//-------------listener buka popup sku trx
document.addEventListener("click", e => {
  const btn = e.target.closest('button.add'); if (!btn) return;
  const type = btn.dataset.type;
  if (!popupConfig[type]) return;
  document.getElementById("stampCache").classList.remove("hide")
  openTrxPopup(type);
});
//-------------listener buka popup sku / tarif NON trx
document.addEventListener("click", e => {
  const btn = e.target.closest('[data-mode="render"][data-type]'); if (!btn) return;
  const type = btn.dataset.type;
  main.classList.add(type)
  if (!popupConfig[type]) return;
  if (type === "sku" || type === "tarif") {
	  document.getElementById("stampCache").classList.remove("hide");
	  document.querySelector(".spacer.popact").classList.add("hide");
	  }
  else {
	  document.getElementById("stampCache").classList.add("hide");
	  document.querySelector(".spacer.popact").classList.remove("hide");
	  }
  openTrxPopup(type);
});
//-------------listener tutup popup
document.addEventListener("click", function(e) {
  const el = e.target.closest('[data-trx="popup"] [data-event]'); if (!el) return;
  const event = el.dataset.event;
  document.querySelector('[data-render="trxList"]').innerHTML="";
  document.querySelector(".footAct").classList.remove("hide");
  document.querySelector(".spacer.popact").classList.remove("hide");
  main.classList.value="";
  body.classList.value="";
  closeTrxPopup();
  document.querySelector(".searchItem").value="";
  if (step === "openCod" && event === "apply") {
      const type = el.dataset.type
	  const step = el.dataset.step
	  stateHandler({layout: { step, type }});
	  startStep();
  }
});
// ----------------------render text mode
const modeLabel = {cod: 'COD',direct: 'DIRECT',stok: 'STOCK',closing: 'Closing COD'};
function renderMode() {
  const el = document.querySelector('#activeMode'); if (!el) return;
  const type = appState.layout.type;
  el.textContent = modeLabel[type] || type || '';
}
// ----------------------render text step
const stepTitle = {
  cart: "Tambah produk ",
  input: "Input data ",
  openCod: "Pembayaran COD ",
  payment: "Pilih pembayaran",
  summary: "Ringkasan transaksi ",
  preview: "Data transaksi ",
  report: "Laporan status ",
  log: "Log system "
};
function renderStep() {
  const titleEl = document.querySelector("#stepTitle");
  if (titleEl && stepTitle[step]) {titleEl.innerHTML = stepTitle[step];}
}
function dataMatch() {
  const currentStep = appState.layout.step; if (!currentStep) return;
  document.querySelectorAll("[data-match]").forEach(el => el.classList.add("hide"));
  const target = document.querySelector(`[data-match="${currentStep}"]`);
  if (target) target.classList.remove("hide");
}
// ------------ render session
function dataType() {
  const type = appState.layout.type;
  const set = document.querySelectorAll('fieldset[data-type]');
  set.forEach(el => {el.classList.add("hide"); 
  if (el.getAttribute("data-type") === type) {el.classList.remove("hide")}});
}
function resetCalcItem() {
  document.getElementById("itemVal").textContent = "";
  document.getElementById("qtyVal").textContent = "";
  document.getElementById("subVal").textContent = "";
}
function resetUi() {
  document.querySelector("header")?.classList.remove("hide");
  document.querySelector("nav")?.classList.add("hide");
  document.querySelector(".spacer")?.classList.add("hide");
  document.querySelector(".container")?.classList.remove("active");
  document.querySelectorAll("[data-match]").forEach(el => el.classList.add("hide"));
  DOM.items.innerHTML=`<li class="noItems">
          <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 512 512">
            <path fill="#ccc" d="m426.645 273.941l.022 99.392l-170.667 96l-170.667-96l-.021-97.749l42.667 24.939l.021 47.85l106.667 59.99l-.022-74.027l21.502-13.189l21.165 13.018l.021 74.198L384 348.352l-.021-49.493zM208.019 57.681l47.391 27.99l.59-.338l.263.146l44.881-26.492l179.404 104.569l-45.042 27.651l45.05 26.593l-180.519 105.42l-44.008-27.032l-45.39 27.898l-180.518-105.42l46.046-27.203l-47.552-29.212zM406.934 192l-151.039-83.072L107.892 192l148.003 83.072z"></path>
          </svg>
          <div>Belum ada produk !</div>
        </li>`;
  document.querySelectorAll("input").forEach(i => i.value = "");
  resetCalcItem();
  resetPayOption();
  menuFocus();
  stateHandler({ layout: { mode: null, type: null, step: null } })
}
function startFocus() {
  const el = document.querySelector('.session[data-set="targetRow"]'); if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus();
}
function menuFocus() {
  const el = document.querySelector('.mainboard'); if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus();
}
function setFocus() {
  const currentStep = appState.layout.step; if (!currentStep) return;
  const el = document.querySelector(`.session[data-match="${currentStep}"]`); if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' }); el.focus();
}
function skipForm() {
  const p = document.querySelector('.next[data-step="payment"]');
  const i = document.querySelector('.next[data-step="input"]');
  if (!p || !i) return;
  const currentType = appState.layout.type;
  if (currentType !== "direct") {p.classList.add("hide");i.classList.remove("hide");} 
	else {p.classList.remove("hide");i.classList.add("hide");}
}
function startStep() {
  document.querySelector("header")?.classList.add("hide");
  document.querySelector("nav")?.classList.remove("hide");
  document.querySelector(".spacer.popact")?.classList.remove("hide");
  document.querySelector(".footAct").classList.add("hide");
  document.querySelector(".container")?.classList.add("active");
  renderMode();
  renderStep();
  dataMatch();
  dataType();
  skipForm();
  startFocus();
}
// ------------- next step handler
const stepHandlers = {
  input: () => collectFormData(),
  openCod: () => startStep(),
  payment: () => {
	  if (mode === "cod") {document.querySelector('.tarif [data-field="fee"]');}
    getPcs();
    renderGrand();
    getPaymentData();
    setFocus();
  },
  preview: () => {
    previewPayload();
    renderPayload();
  },
  log: () => stateHandler({ layout: { mode: null, type: null, step: null } }),
  reset: () => resetUi()
};
// --------------- Next step router
function nextStep() {
  const { mode, step } = appState.layout;
  if (!step) return;
  dataMatch();
  dataType();
  renderStep();
  const billEl = document.querySelector(".bill [data-mode]");
  if (billEl) {billEl.classList.toggle("hide", mode !== "item");}
  const handler = stepHandlers[step];
  if (handler) handler();
}
 // listener back
document.addEventListener("click", e => {
  const btn = e.target.closest("nav button"); if (!btn) return;
  resetUi();
 });
// Listener next step(footer)
document.addEventListener("click", e => {
  const btn = e.target.closest(".footAct .next"); if (!btn) return;
  const step = btn.dataset.step || null;
  stateHandler({layout: { step }});
  nextStep();
});
// Listener menu
document.querySelector(".menu").addEventListener("click", e => {
  const btn = e.target.closest("[data-step]"); if (!btn) return;
  const mode = btn.dataset.mode || null;
  const step = btn.dataset.step || null;
  const type = btn.dataset.type || null;
  stateHandler({layout: { mode, step, type }});
  if (mode === "item") {
	  startStep();}
  else {
      main.classList.add(type)
	  openTrxPopup(type);
	  document.getElementById("stampCache").classList.add("hide")
  }
});

const backSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
							    <path fill="currentColor" d="M16.62 2.99a1.25 1.25 0 0 0-1.77 0L6.54 11.3a.996.996 0 0 0 0 1.41l8.31 8.31c.49.49 1.28.49 1.77 0s.49-1.28 0-1.77L9.38 12l7.25-7.25c.48-.48.48-1.28-.01-1.76"></path>
							</svg>`;
document.addEventListener("DOMContentLoaded", () => {
	 initMenu();
document.querySelectorAll("[data-match]").forEach(el => el.classList.add("hide"));
document.querySelector("nav").classList.add("hide");
document.querySelector("nav button").innerHTML= backSvg;
document.querySelector(".spacer").classList.add("hide");
resetPayOption();
});