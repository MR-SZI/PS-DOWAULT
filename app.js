const views = {
  browser: document.getElementById('browserView'),
  projects: document.getElementById('projectsView'),
  downloads: document.getElementById('downloadsView'),
  files: document.getElementById('filesView'),
  settings: document.getElementById('settingsView')
};
const navButtons = [...document.querySelectorAll('.nav-item')];
function showView(name) {
  Object.values(views).forEach(v => v.classList.remove('active'));
  (views[name] || views.browser).classList.add('active');
  navButtons.forEach(b => b.classList.toggle('active', b.dataset.view === name));
}
navButtons.forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
document.querySelectorAll('[data-view="browser"]').forEach(b => b.addEventListener('click', () => showView('browser')));
document.getElementById('creatorLink').addEventListener('click', () => showView('projects'));
document.getElementById('creatorLinkSettings').addEventListener('click', () => showView('projects'));

let historyStack = [], historyIndex = -1;
const addressInput = document.getElementById('addressInput');
function normalizeAddress(value) {
  const v = value.trim();
  if (!v) return '';
  if (/^https?:\/\//i.test(v)) return v;
  if (/^[\w.-]+\.[a-z]{2,}([/:?#].*)?$/i.test(v)) return 'https://' + v;
  return 'https://www.google.com/search?q=' + encodeURIComponent(v);
}
function navigate(value) {
  const url = normalizeAddress(value);
  if (!url) return;
  addressInput.value = url;
  historyStack = historyStack.slice(0, historyIndex + 1);
  historyStack.push(url); historyIndex++;
  document.getElementById('heroInput').value = value;
  document.getElementById('browserView').innerHTML = `<div class="empty-state"><div class="empty-icon">↗</div><h2>Ready to browse</h2><p>Navigation preview: <a style="color:#77b2ff" href="${url}" target="_blank" rel="noopener">Open ${url.replace(/[&<>"]/g, '')}</a></p><p class="note">Full webpage rendering requires integration with a native browser engine.</p></div><footer class="creator-footer"><button id="creatorLinkDynamic">CREATED BY <strong>MR-SZI</strong><span>↗</span></button></footer>`;
  document.getElementById('creatorLinkDynamic').addEventListener('click', () => showView('projects'));
}
document.getElementById('addressForm').addEventListener('submit', e => {e.preventDefault(); navigate(addressInput.value);});
document.getElementById('heroSearch').addEventListener('submit', e => {e.preventDefault(); navigate(document.getElementById('heroInput').value);});
document.querySelectorAll('.quick-links button').forEach(b => b.addEventListener('click', () => navigate(b.dataset.url)));
document.getElementById('backBtn').addEventListener('click', () => {if(historyIndex>0){historyIndex--;navigateFromHistory();}});
document.getElementById('forwardBtn').addEventListener('click', () => {if(historyIndex<historyStack.length-1){historyIndex++;navigateFromHistory();}});
function navigateFromHistory(){const u=historyStack[historyIndex];addressInput.value=u;document.getElementById('browserView').innerHTML=`<div class="empty-state"><div class="empty-icon">↗</div><h2>Ready to browse</h2><p><a style="color:#77b2ff" href="${u}" target="_blank" rel="noopener">Open ${u.replace(/[&<>"]/g,'')}</a></p></div>`;}
document.getElementById('reloadBtn').addEventListener('click', () => {if(historyIndex>=0) navigateFromHistory();});
document.getElementById('addTab').addEventListener('click', () => {const strip=document.getElementById('tabStrip');const n=strip.querySelectorAll('.tab').length+1;const tab=document.createElement('button');tab.className='tab active';tab.innerHTML=`New tab ${n} <span>×</span>`;strip.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));strip.insertBefore(tab,document.getElementById('addTab'));});

const proxyFields = ['proxyType','proxyHost','proxyPort','proxyUser','proxyPass'];
function getProxy(){return Object.fromEntries(proxyFields.map(id=>[id,document.getElementById(id).value]));}
function saveProxy(){try{localStorage.setItem('psd_proxy',JSON.stringify(getProxy()));}catch(e){}}
try{const saved=JSON.parse(localStorage.getItem('psd_proxy')||'null');if(saved)proxyFields.forEach(id=>{if(saved[id]!==undefined)document.getElementById(id).value=saved[id];});}catch(e){}
document.getElementById('saveProxy').addEventListener('click',()=>{saveProxy();document.getElementById('proxyNote').textContent='Proxy preferences saved on this device. Proxy routing is not active in this prototype.';});
let proxyConnected=false;
document.getElementById('proxyToggle').addEventListener('click',()=>{
  const host=document.getElementById('proxyHost').value.trim(),port=document.getElementById('proxyPort').value.trim();
  if(!proxyConnected && (!host || !/^\d{1,5}$/.test(port) || Number(port)>65535 || Number(port)<1)){
    document.getElementById('proxyNote').textContent='Enter a valid server address and port first.';return;
  }
  proxyConnected=!proxyConnected;
  // This is a UI simulation only; no network proxy is established.
  document.getElementById('proxyToggle').textContent=proxyConnected?'Disconnect':'Connect';
  document.getElementById('proxyStatus').textContent=proxyConnected?'SIMULATED':'DISCONNECTED';
  document.getElementById('proxyStatus').classList.toggle('on',proxyConnected);
  document.getElementById('connectionLabel').textContent=proxyConnected?'Proxy preview enabled':'Direct connection';
  document.querySelector('.connection').classList.toggle('connected',proxyConnected);
  document.getElementById('proxyNote').textContent=proxyConnected?'Preview state only. Browser traffic is still direct until native proxy support is implemented.':'Proxy preview disconnected.';
});
