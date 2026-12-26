// Pure rendering: data in, HTML string out. No DOM, no clock, no randomness.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

const TILTS = ['-1.2deg', '0.8deg', '-0.5deg', '1.3deg', '-0.9deg', '0.6deg'];
const PAPERS = ['#f1e2bf', '#ecd9b0', '#f4e7c8'];

const ICONS = {
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  laptop: '<rect x="4" y="4" width="16" height="11" rx="1"/><path d="M2 19h20"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  any: '<rect x="2" y="5" width="13" height="10" rx="1"/><path d="M1 18h15"/><rect x="17" y="8" width="6" height="12" rx="1"/>',
};

export function deviceBadge(device, devices) {
  const d = devices[device];
  if (!d) throw new Error(`Unknown device: ${device}`);
  return (
    `<span class="device"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[d.icon]}</svg>` +
    `${esc(d.label)}</span>`
  );
}

export function renderNotice(n, i, devices) {
  const style = `--tilt:${TILTS[i % TILTS.length]};--paper:${PAPERS[i % PAPERS.length]};--seal:${esc(n.seal)}`;
  return `<li><a class="notice" href="${esc(n.url)}" style="${style}">
  <span class="kicker">${esc(n.kicker)}</span>
  <h2>${esc(n.name)}</h2>
  <span class="notice-body"><p>${esc(n.text)}</p><span class="print"><img src="${esc(n.shot)}" alt="Bildschirmfoto von ${esc(n.name)}" width="320" height="180" loading="lazy"></span></span>
  ${deviceBadge(n.device, devices)}
  <span class="notice-foot"><span class="cta">${esc(n.cta)} →</span><span class="seal" aria-hidden="true">${esc(n.name[0])}</span></span>
</a></li>`;
}

export function renderTool(t) {
  return `<li><a class="tool" href="${esc(t.url)}"><span class="tool-name">${esc(t.name)}</span><span>${esc(t.text)}</span></a></li>`;
}

export const renderNotices = (notices, devices) => notices.map((n, i) => renderNotice(n, i, devices)).join('\n');
export const renderTools = (tools) => tools.map(renderTool).join('\n');
