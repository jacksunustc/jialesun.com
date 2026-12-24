// Title, authors, venue, year, link. The first three are featured.
const papers = [
["Neodymium-implanted photonic integrated amplifiers, tunable lasers and femtosecond oscillators", "J Sun*, X Ji*, S Lerner, Z Qiu, Y Liu, X Yang, Y Xie, A Köhler, L Kyncl, …", "arXiv", "2026", "https://arxiv.org/abs/2611.35213"],
["Coherent forward intermodal scattering in ultra-low-loss multimode photonic waveguides", "J Sun, G Arregui, M Albrechtsen, S Shang, A Gelash, X Ji, Z Qiu, X Yang, …", "CLEO: Science and Innovations", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:LkGwnXOMwfcC"],
["A fully integrated dispersion-managed femtosecond mode-locked laser", "X Li*, X Yang*, Z Qiu*, J Sun*, X Ji, J Hu, G Likhachev, Y Zhang, U Kentsch, …", "arXiv", "2026", "https://arxiv.org/abs/2608.09631"],
["CMOS-BEOL compatible, high power and efficiency erbium doped waveguide amplifiers", "J Sun, S Lerner, Z Qiu, X Yang, X Ji, Y Zhang, G Lihachev, U Kentsch, C Ronning, TJ Kippenberg", "CLEO: Applications and Technology, AM3B.1", "2026", "https://opg.optica.org/abstract.cfm?uri=CLEO_AT-2026-AM3B.1"],
["High-pulse-energy integrated mode-locked laser using a Mamyshev oscillator", "Z Qiu, X Yang, X Li, J Hu, Z Liu, Y Zhang, X Ji, J Sun, G Lihachev, Z Li, …", "Nature", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:Tyk-4Ss8FVUC"],
["Wafer-scale manufacturing of ultra-broadband, high-power erbium-doped integrated lasers", "X Ji, X Yang, Y Liu, Z Qiu, G Lihachev, S Bianconi, J Sun, A Voloshin, …", "Nature Communications", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:IjCSPb-OGe4C"],
["Packaged erbium-doped waveguide amplifier for next-generation radio access networks", "L Rinaldi, MM Hossen, X Yang, X Ji, Z Qiu, J Sun, G Lihachev, U Kentsch, …", "CLEO: Science and Innovations", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:roLk4NBRz8UC"],
["Heterogeneously integrated lithium tantalate-on-silicon nitride modulators for high-speed communications", "J Cai*, A Kotz*, H Larocque*, C Wang, X Ji, J Zhang, D Drayss, J Sun, …", "Nature Communications", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:Y0pCki6q_DkC"],
["Copper damascene process-based high-performance thin-film lithium tantalate modulators", "M Lin, Z Li, A Kotz, H Larocque, N Kuznetsov, J Sun, Y Zhang, S Zheng, …", "Nature Communications", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:W7OEmFMy1HYC"],
["Terabit-scale wavelength-multiplexed transmitter enabled by thin-film lithium tantalate", "SU Hulyal*, D Fang*, J Cai*, X Ji, A Kotz, J Sun, C Koos, TJ Kippenberg", "arXiv", "2026", "https://arxiv.org/abs/2610.26674"],
["Lithium tantalate integrated extended grating-based lasers with Hertz linewidth", "H Larocque*, Z Yuan*, Z Li, G Scarioni, A Schoels, J Sun, A Siddharth, X Ou, …", "arXiv", "2026", "https://arxiv.org/abs/2609.14777"],
["A photonic integrated dispersion-managed femtosecond mode-locked laser", "X Li, Z Qiu, X Yang, X Ji, J Sun, J Hu, G Likhachev, U Kentsch, …", "European Conference on Integrated Optics", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:8k81kl-MbHgC"],
["Turn-key photonic integrated mode-locked lasers based on a Mamyshev oscillator", "Z Qiu, X Yang, X Li, J Hu, Z Liu, Y Zhang, X Ji, J Sun, G Lihachev, Z Li, …", "European Conference on Integrated Optics", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:ufrVoPGSRksC"],
["Self-Similar Parabolic Pulse Amplification in an Integrated Erbium-Doped Waveguide Amplifier", "X Yang, Z Qiu, X Li, Y Zhang, J Sun, X Ji, TJ Kippenberg", "CLEO: Science and Innovations", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:0EnyYjriUFMC"],
["First EDWA-Boosted Full C-Band Coherent Transmission", "D Che, S Grillanda, G Raybon, X Chen, E Burrows, J Sun, Z Qiu, X Ji, …", "CLEO: Science and Innovations", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:Se3iqnhoufwC"],
["A photonic integrated mode-locked laser with dispersion-managed soliton mode-locking", "X Li, Z Qiu, X Yang, X Ji, J Sun, J Hu, G Likhachev, U Kentsch, …", "CLEO: Science and Innovations", "2026", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:_FxGoFyzp5QC"],
["High-Energy Mode-Locked Pulses from a Photonic Integrated Mamyshev Oscillator", "Z Qiu, Z Liu, X Yang, J Hu, Y Zhang, J Sun, X Ji, G Likhachev, X Li, Z Li, …", "CLEO: Science and Innovations", "2025", "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=p9k2A8EAAAAJ&citation_for_view=p9k2A8EAAAAJ:9yKSN-GCB0IC"]
];

const $ = selector => document.querySelector(selector);
const root = document.documentElement;
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.theme = root.dataset.theme } catch {}
};

const menu = $('.research-menu');
document.addEventListener('click', event => {
  if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const search = $('input');
function render() {
  const full = location.hash === '#publications';
  const query = search.value.trim().toLowerCase();
  $('#list').innerHTML = papers.map(([title,authors,venue,year,url],i) => {
    if (full ? ![title,authors,venue,year].join(' ').toLowerCase().includes(query) : i>=3) return '';
    return `<a class="paper" href="${url}">
    <div><div class="meta">${venue} <span>·</span> ${year}</div>
    <h3>${title}</h3><div class="authors">${authors.replace('J Sun','<strong>J Sun</strong>').replaceAll('*','<sup>*</sup>')}</div></div>
    <svg><use href="#arrow"/></svg></a>`;
  }).join('') || '<p>No matching publications.</p>';
}
async function updateVideo() {
  const link = $('#guitar-video');
  try {
    const response = await fetch('https://raw.githubusercontent.com/jacksunustc/jialesun.com/youtube-latest/latest.json');
    if (!response.ok) return;
    const {id, title} = await response.json();
    if (!/^[A-Za-z0-9_-]{11}$/.test(id) || typeof title !== 'string' || !title.trim()) return;
    link.href = 'https://www.youtube.com/watch?v=' + id;
    link.querySelector('span').textContent = 'Latest: ' + title;
  } catch {
    // Keep the channel uploads link if metadata is unavailable.
  }
}

function route() {
  menu.open = false;
  const hash = location.hash || '#home';
  const full = hash === '#publications';
  if (hash === '#hobbies') updateVideo();
  const standalone = hash === '#notes' || hash === '#hobbies';
  document.body.classList.toggle('full',full || standalone);
  $('.papers').hidden = standalone;
  document.querySelectorAll('.standalone').forEach(section => {
    section.hidden = hash !== '#' + section.id;
  });
  $('.heading h2').textContent = full ? 'Publications' : 'Selected publications';
  $('#all').innerHTML = (full ? 'Google Scholar' : 'View all publications')+' <svg><use href="#arrow"/></svg>';
  $('#all').href = full ? $('.links a:nth-child(2)').href : '#publications';
  $('#filters').hidden = !full;
  search.value = '';
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===hash));
  render();
  if (full || standalone || hash==='#home') window.scrollTo(0,0);
  else document.getElementById(hash.slice(1))?.scrollIntoView();
}
search.oninput = render;
window.addEventListener('hashchange',route);
route();
