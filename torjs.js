// ========================
// DORKSEARCH PRO - ONION DIRECTORY
// Custom directory of Tor onion services.
// ========================

const CATEGORIES = {
  VPN: { label: "VPNs", icon: "fa-shield-alt" },
  PRIVACY: { label: "Privacy & Anonymity", icon: "fa-user-shield" },
  SECURITY: { label: "Security & Crypto", icon: "fa-key" },
  TOOLS: { label: "Utilities & Generators", icon: "fa-tools" },
  DEV: { label: "Code & Hosting", icon: "fa-code" },
  SEARCH: { label: "Search & Knowledge", icon: "fa-search" },
  LINUX: { label: "OS & Software", icon: "fa-linux" },
  COMMS: { label: "Collab & Comms", icon: "fa-envelope" }
};

const onionData = [
  // VPNs
  { name: "Cryptostorm", cat: "VPN", scheme: "http",
    addr: "stormwayszuh4juycoy4kwoww5gvcu2c4tdtpkup667pdwe4qenzwayd.onion/",
    desc: "Privacy-focused VPN service." },
  { name: "AirVPN", cat: "VPN", scheme: "http",
    addr: "airvpn3epnw2fnsbx5x2ppzjs6vxtdarldas7wjyqvhscj7x43fxylqd.onion/",
    desc: "VPN service based on OpenVPN and WireGuard." },
  { name: "Mullvad VPN", cat: "VPN", scheme: "http",
    addr: "o54hon2e2vj6c7m3aqqu6uyece65by3vgoxxhlqlsvkmacw6a7m7kiad.onion/",
    desc: "Privacy-oriented VPN provider, reachable over Tor." },

  // Privacy & Anonymity
  { name: "BrowsInfo", cat: "PRIVACY", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/binfo_check_anonymity.php",
    desc: "Browser anonymity check tool." },
  { name: "Skynet Anonymous Ecology", cat: "PRIVACY", scheme: "http",
    addr: "skynet2hexb7hiqz3yr5tllpocyvy5my7vyioj7vhvaleoulem72okid.onion:81/",
    desc: "Anonymous ecology and resources portal." },
  { name: "KYCnot.me", cat: "PRIVACY", scheme: "http",
    addr: "kycnotmezdiftahfmc34pqbpicxlnx3jbf5p7jypge7gdvduu7i6qjqd.onion/",
    desc: "Directory of non-KYC crypto exchanges and services." },
  { name: "sms4sats", cat: "PRIVACY", scheme: "http",
    addr: "sms4sat6y7lkq4vscloomatwyj33cfeddukkvujo2hkdqtmyi465spid.onion/",
    desc: "Receive SMS verifications paid with Bitcoin Lightning." },
  { name: "CrySP", cat: "PRIVACY", scheme: "http",
    addr: "uwcryspionvholmkfxoqt2xns5mvnct34ytacugxtqpqrnka2oqm6kqd.onion/",
    desc: "Cryptography, Security, and Privacy resources." },
  { name: "PrivacyDev", cat: "PRIVACY", scheme: "http",
    addr: "g4c3eya4clenolymqbpgwz3q3tawoxw56yhzk4vugqrl6dtu3ejvhjid.onion/",
    desc: "Privacy-friendly frontends and open-source services." },
  { name: "Right to privacy", cat: "PRIVACY", scheme: "http",
    addr: "gg6zxtreajiijztyy5g6bt5o6l3qu32nrg7eulyemlhxwwl6enk6ghad.onion/",
    desc: "Advocacy and resources on the right to privacy." },
  { name: "TOSBack", cat: "PRIVACY", scheme: "http",
    addr: "xkp3bueakhnea3hw4t4izybudyysnoc4jt746z7555mpv2w4p73ihhyd.onion/",
    desc: "Tracks changes in online terms of service and privacy policies." },
  { name: "Have I Been Pwned?", cat: "PRIVACY", scheme: "http",
    addr: "pwneduufdnxe3dvfwvnzlv5rt4xbfaepc6rw5pajekuwqxe32uivkyyd.onion/",
    desc: "Check if your email or phone is in a data breach." },

  // Security & Crypto
  { name: "XMR node", cat: "SECURITY", scheme: "http",
    addr: "livk2fpdv4xjnjrbxfz2tw3ptogqacn2dwfzxbxr3srinryxrcewemid.onion/",
    desc: "Monero (XMR) remote node over Tor." },
  { name: "XMR directory", cat: "SECURITY", scheme: "http",
    addr: "crrqkbf5yhx3yz7cf5wa25bw74nuzks5fr6lb76ctmrbgv7jtp2e33ad.onion/",
    desc: "Directory of Monero (XMR) resources and nodes." },
  { name: "keys.openpgp.org", cat: "SECURITY", scheme: "http",
    addr: "zkaan2xfbuxia2wpf7ofnkbz6r5zdbbvxbunvp5g2iebopbfc4iqmbad.onion/",
    desc: "Verifying OpenPGP keyserver." },
  { name: "DarkNet OpenGPG key server", cat: "SECURITY", scheme: "http",
    addr: "6wnticdnlmwhzxvlnghsotr6qrfudpteawkt4gaow2edgajzt65dlqid.onion:11371/",
    desc: "OpenPGP key server over Tor." },
  { name: "Dead Drop", cat: "SECURITY", scheme: "http",
    addr: "67pwjmdrwq7a7b2j3opm3ht7nqfey5gmtpufk65h6akrga7qasctk2ad.onion/",
    desc: "Anonymous file and message drop service." },

  // Utilities & Generators
  { name: "Fake ID Generator", cat: "TOOLS", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/fakeid.php",
    desc: "Generates random fictional identities for privacy testing." },
  { name: "tc", cat: "TOOLS", scheme: "http",
    addr: "r4f5fajp2oiuhjqyass3nogu55sivxnc42fnwankiynf6o5jpno6exad.onion/tc.html",
    desc: "Web utility hosted on Tor." },
  { name: "SimplyTranslate 1", cat: "TOOLS", scheme: "http",
    addr: "xxtbwyb5z5bdvy2f6l2yquu5qilgkjeewno4qfknvb3lkg3nmoklitid.onion/",
    desc: "Privacy-friendly frontend for translation services (mirror 1)." },
  { name: "SimplyTranslate 2", cat: "TOOLS", scheme: "http",
    addr: "fmgp3rg56ng6mtb5gvu5hgzwwdyzgkmnanettwnmbnueues7ndw2fkyd.onion/",
    desc: "Privacy-friendly frontend for translation services (mirror 2)." },
  { name: "Correct Horse Battery Stable", cat: "TOOLS", scheme: "http",
    addr: "correct2qlofpg4tjz5m7zh73lxtl7xrt2eqj27m6vzoyoqyw4d4pgyd.onion/",
    desc: "Passphrase generator based on the XKCD method." },
  { name: "Elf Qrin's Hidden Lab", cat: "TOOLS", scheme: "http",
    addr: "elfqv3zjfegus3bgg5d7pv62eqght4h6sl6yjjhe7kjpi2s56bzgk2yd.onion/",
    desc: "Collection of privacy tools, generators, and scripts." },
  { name: "PasswordFox", cat: "TOOLS", scheme: "http",
    addr: "juwdm7jkgihsb6ii6dfvg5wyqvfaw43sksgsyoh6ewylhevgqabfwjid.onion/",
    desc: "Password utility and generator." },
  { name: "Password Fox", cat: "TOOLS", scheme: "http",
    addr: "passfoxyz6w6x6rk2j7kmvrlpa5o7n25mwe7wu6pr6v3lb62tzkqgcad.onion/",
    desc: "Password generation and management tool." },
  { name: "Name generator", cat: "TOOLS", scheme: "http",
    addr: "agnuezlvxprtgow6gbcwnii5j3xczqs2pqh2xrxb2qahmzs6mr75nnid.onion/",
    desc: "Random name generator." },
  { name: "Secure password generator", cat: "TOOLS", scheme: "http",
    addr: "password2fofn6xamqgltp6il66zg3smsr2426qlmvucjufkpbbazmad.onion/",
    desc: "Generates strong random passwords." },

  // Code & Hosting
  { name: "Darktea", cat: "DEV", scheme: "http",
    addr: "it7otdanqu7ktntxzm427cba6i53w6wlanlh23v5i3siqmos47pzhvyd.onion/",
    desc: "Self-hosted Git service (Gitea instance)." },
  { name: "Forgejo", cat: "DEV", scheme: "http",
    addr: "qt5vr747phiq55ubqip4hflmpygzl374mum2zbyqdxg6sqbngmzlqhid.onion/",
    desc: "Lightweight software forge and Git hosting." },
  { name: "Gogs", cat: "DEV", scheme: "http",
    addr: "xdhbqaloeg5bid3tzjpllhnxisdguz34xtoc7qegnmh3essuesfdyqid.onion/",
    desc: "Self-hosted Git service instance." },
  { name: "git.dotya.ml", cat: "DEV", scheme: "http",
    addr: "2crftbzxbcoqolvzreaaeyrod5qwycayef55gxgzgfcpqlaxrnh3kkqd.onion/",
    desc: "Git repository hosting service." },
  { name: "Sizeof(cat)", cat: "DEV", scheme: "http",
    addr: "sizeofaex6zgovemvemn2g3jfmgujievmxxxbcgnbrnmgcjcjpiiprqd.onion/",
    desc: "Tech blog and programming resources." },
  { name: "Layerweb", cat: "DEV", scheme: "http",
    addr: "layerwei4c7zszjpezw2nmmpissihrqetku3pq74evboalm2uw4rl7ad.onion/",
    desc: "Web services and hosting on Tor." },

  // Search & Knowledge
  { name: "Wikipedia 1", cat: "SEARCH", scheme: "http",
    addr: "tdx37ew3oke5rxn3yi5r5665ka7ozvehnd4xmnjxxdvqorias2nyl4qd.onion/",
    desc: "Wikipedia mirror over Tor (mirror 1)." },
  { name: "Wikipedia 2", cat: "SEARCH", scheme: "http",
    addr: "ybgg2evrcdz37y2qes23ff3wjqjdn33tthgoagi76vhxytu4mpxiz5qd.onion/",
    desc: "Wikipedia mirror over Tor (mirror 2)." },
  { name: "MetaGer", cat: "SEARCH", scheme: "http",
    addr: "metagerv65pwclop2rsfzg4jwowpavpwd6grhhlvdgsswvo6ii4akgyd.onion/",
    desc: "Privacy-protecting metasearch engine." },
  { name: "Scribe", cat: "SEARCH", scheme: "http",
    addr: "3xejtix5tkneqclwbcuqi2mysi3bqp6qv2b3jwp466itjzjjptiwhdqd.onion/",
    desc: "Alternative lightweight frontend for Medium." },
  { name: "Vern", cat: "SEARCH", scheme: "http",
    addr: "vernccvbvyi5qhfzyqengccj7lkove6bjot2xhh5kajhwvidqafczrad.onion/",
    desc: "Community-run privacy services and search tools." },
  { name: "The Free Heaven Project", cat: "SEARCH", scheme: "http",
    addr: "7fa6xlti5joarlmkuhjaifa47ukgcwz6tfndgax45ocyn4rixm632jid.onion/",
    desc: "Digital library and open knowledge archive." },

  // OS & Software
  { name: "Debian", cat: "LINUX", scheme: "http",
    addr: "5ekxbftvqg26oir5wle3p27ax3wksbxcecnm6oemju7bjra2pn26s3qd.onion/",
    desc: "Official Debian repositories and resources over Tor." },
  { name: "Debdeltas", cat: "LINUX", scheme: "http",
    addr: "h3zfg7pvbedsteur5ruyvku7p7bvmx3tws7m5uxnes53cu6xaiscubyd.onion/",
    desc: "Debian delta packages service over Tor." },

  // Collab & Comms
  { name: "CryptPad", cat: "COMMS", scheme: "http",
    addr: "jatqcuw3s2earcfzphl224ua3i7j2n76vid4vegguiaaavr5z46q4aad.onion/",
    desc: "End-to-end encrypted collaborative office suite." },
  { name: "Disroot", cat: "COMMS", scheme: "http",
    addr: "j4dhkkrfv66no3miwc7dv22cytk4rcjlsv6yqsjxgcnkswxqlbjuh2qd.onion/",
    desc: "Online services platform focused on freedom, privacy, and federation." }
];

let activeCategory = "ALL";

document.addEventListener('DOMContentLoaded', () => {
  renderFilters();
  renderLinks();
  setupEvents();
  updateStats();
  setupScrollTop();
  spawnComets();
});

// ----- RENDER -----
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderFilters() {
  const box = document.getElementById('filter-chips');
  if (!box) return;
  box.textContent = '';

  const make = (key, label) => {
    const b = el('button', 'chip' + (key === activeCategory ? ' active' : ''), label);
    b.type = 'button';
    b.dataset.cat = key;
    b.addEventListener('click', () => {
      activeCategory = key;
      renderFilters();
      renderLinks();
    });
    return b;
  };

  box.appendChild(make('ALL', 'ALL'));
  Object.keys(CATEGORIES).forEach(k => box.appendChild(make(k, CATEGORIES[k].label.toUpperCase())));
}

function renderLinks() {
  const container = document.getElementById('links-container');
  if (!container) return;
  const q = (document.getElementById('search-links')?.value || '').trim().toLowerCase();

  const items = onionData.filter(i => {
    const inCat = activeCategory === 'ALL' || i.cat === activeCategory;
    const hay = `${i.name} ${i.desc} ${i.addr} ${CATEGORIES[i.cat].label}`.toLowerCase();
    return inCat && (!q || hay.includes(q));
  });

  container.textContent = '';

  if (!items.length) {
    container.appendChild(el('div', 'empty-state', 'No services match your filter.'));
    return;
  }

  items.forEach(i => {
    const card = el('div', 'card');
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', i.name);

    const top = el('div', 'card-top');
    top.appendChild(el('h3', '', i.name));
    top.appendChild(el('span', 'card-cat', CATEGORIES[i.cat].label.toUpperCase()));
    card.appendChild(top);

    card.appendChild(el('p', '', i.desc));
    card.appendChild(el('code', 'onion-addr', i.addr));

    const actions = el('div', 'card-actions');
    const fullUrl = `${i.scheme}://${i.addr}`;

    const copy = el('button', 'card-btn primary');
    copy.type = 'button';
    copy.innerHTML = '<i class="fas fa-copy"></i> COPY';
    copy.addEventListener('click', () => copyText(fullUrl));
    actions.appendChild(copy);

    const open = el('a', 'card-btn secondary');
    open.href = fullUrl;
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    open.title = 'Opens only inside Tor Browser';
    open.innerHTML = '<i class="fas fa-external-link-alt"></i> TOR';
    actions.appendChild(open);

    if (i.official) {
      const verify = el('a', 'card-btn secondary');
      verify.href = i.official;
      verify.target = '_blank';
      verify.rel = 'noopener noreferrer';
      verify.title = 'Official clearnet page to cross-check the address';
      verify.innerHTML = '<i class="fas fa-check-double"></i> VERIFY';
      actions.appendChild(verify);
    }

    card.appendChild(actions);
    container.appendChild(card);
  });
}

function updateStats() {
  const set = (id, v) => { const n = document.getElementById(id); if (n) n.textContent = v; };
  set('total-links', onionData.length);
  set('total-cats', Object.keys(CATEGORIES).length);
  set('listing-counter', `LISTED: ${onionData.length}`);
}

// ----- EVENTS -----
function setupEvents() {
  const input = document.getElementById('search-links');
  if (input) input.addEventListener('input', renderLinks);
}

function clearSearch() {
  const input = document.getElementById('search-links');
  if (input) input.value = '';
  activeCategory = 'ALL';
  renderFilters();
  renderLinks();
}

function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => showNotification('Address copied. Paste it into Tor Browser.', 'success'))
    .catch(() => showNotification('Failed to copy to clipboard', 'error'));
}

// ----- TOASTS -----
function showNotification(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = el('div', `toast toast-${type}`);
  const icon = type === 'success' ? 'fa-check' : (type === 'error' || type === 'warning') ? 'fa-exclamation-triangle' : 'fa-info-circle';
  const i = el('i', `fas ${icon}`);
  toast.appendChild(i);
  toast.appendChild(el('span', '', message));
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3000);
}

// ----- SCROLL TOP -----
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function setupScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
}

// ----- COMETS -----
function createComet() {
  const comet = document.createElement('div');
  comet.className = 'comet';
  const duration = 4 + Math.random() * 6;
  comet.style.left = Math.random() * 100 + '%';
  comet.style.setProperty('--comet-duration', duration + 's');
  comet.style.setProperty('--comet-size', (2 + Math.random() * 3) + 'px');
  comet.style.setProperty('--tail-length', (80 + Math.random() * 150) + 'px');
  document.body.appendChild(comet);
  setTimeout(() => comet.remove(), duration * 1000);
}
function spawnComets() {
  createComet();
  setTimeout(spawnComets, 1500 + Math.random() * 3000);
}

window.clearSearch = clearSearch;
window.scrollToTop = scrollToTop;