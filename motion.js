const motionStyles = document.createElement('link');
motionStyles.rel = 'stylesheet';
motionStyles.href = 'motion-icons.css';
document.head.append(motionStyles);
const refinementStyles = document.createElement('link');
refinementStyles.rel = 'stylesheet';
refinementStyles.href = 'motion-refinement.css';
document.head.append(refinementStyles);

// Consistent 24px outline icons based on the Lucide visual language.
const iconPaths = {
  qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M16 11h1M21 11v5M16 16h5M16 21h5M21 21v.01"/>',
  sms: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 10h8M8 14h5"/>',
  mail: '<rect width="18" height="14" x="3" y="5" rx="2"/><path d="m3 7 9 6 9-6"/>',
  whatsapp: '<path d="M20 11.5a8 8 0 0 1-11.8 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z"/><path d="M8.6 8.4c.6 2.7 2 4.1 4.8 5"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
  request: '<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/>',
  store: '<path d="M4 10v11h16V10M3 10l2-7h14l2 7"/><path d="M8 21v-6h8v6M3 10c1.5 2 3.5 2 5 0 1.5 2 3.5 2 5 0 1.5 2 3.5 2 5 0 1 1.3 2 1.3 3 0"/>',
  remote: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M9 18h6M8 6h8M12 10v4M10 12h4"/>',
  checkout: '<rect width="18" height="14" x="3" y="5" rx="2"/><path d="M3 9h18M7 15h4"/>',
  verify: '<path d="M20 6 9 17l-5-5"/>',
  receipt: '<path d="M5 3h14v19l-3-2-4 2-4-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  hotel: '<path d="M4 21V5h12v16M16 10h4v11M8 9h1M12 9h1M8 13h1M12 13h1M8 17h5"/>',
  restaurant: '<path d="M6 3v8M3 3v5a3 3 0 0 0 6 0V3M6 11v10M16 3v18M16 3c4 2 5 7 0 10"/>',
  health: '<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="M9 12h6M12 9v6"/>',
  retail: '<path d="M6 2h12l3 6-9 14L3 8z"/><path d="M3 8h18M9 2 7 8l5 14 5-14-2-6"/>',
  travel: '<path d="M22 2 9 15M22 2l-6 19-4-8-8-4z"/>',
  service: '<circle cx="12" cy="8" r="4"/><path d="M4 22c0-5 3.5-8 8-8s8 3 8 8"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  settlement: '<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M12 3l9 5H3z"/>',
  pause: '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>',
  play: '<path d="m8 5 11 7-11 7z"/>'
};

const svgIcon = (name, className = '') => `<svg class="xb-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.verify}</svg>`;
const channelIcons = { qr: 'qr', sms: 'sms', email: 'mail', whatsapp: 'whatsapp', link: 'link' };
document.querySelectorAll('[data-channel]').forEach((button) => button.insertAdjacentHTML('afterbegin', svgIcon(channelIcons[button.dataset.channel])));
document.querySelectorAll('.experience-duo article').forEach((article, index) => article.insertAdjacentHTML('afterbegin', `<span class="experience-icon">${svgIcon(index ? 'remote' : 'store', 'xb-icon-lg')}</span>`));
['request', 'link', 'checkout', 'receipt'].forEach((name, index) => document.querySelectorAll('.journey article')[index]?.insertAdjacentHTML('afterbegin', `<span class="journey-icon">${svgIcon(name)}</span>`));
['hotel', 'restaurant', 'health', 'retail', 'travel', 'service'].forEach((name, index) => document.querySelectorAll('.industry-grid article')[index]?.insertAdjacentHTML('afterbegin', svgIcon(name, 'industry-icon')));
document.querySelectorAll('.security-list span').forEach((span) => span.insertAdjacentHTML('afterbegin', svgIcon('shield')));
document.querySelectorAll('.infrastructure>div:first-child span').forEach((span, index) => span.insertAdjacentHTML('afterbegin', svgIcon(['qr', 'sms', 'link'][index])));
document.querySelectorAll('.infrastructure>div:last-of-type span').forEach((span, index) => span.insertAdjacentHTML('afterbegin', svgIcon(index === 2 ? 'globe' : 'settlement')));
document.querySelectorAll('.pricing-section li').forEach((item) => item.insertAdjacentHTML('afterbegin', svgIcon('verify')));

// Natural Earth 1:110m geometry, projected locally into a responsive SVG.
const network = document.querySelector('.network');
if (network) {
  const project = ([longitude, latitude]) => [((longitude + 180) / 360) * 520, ((90 - latitude) / 180) * 300];
  const ringToPath = (ring) => ring.map((point, index) => { const [x, y] = project(point); return `${index ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(' ') + 'Z';
  const geometryToPath = (geometry) => (geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates).flatMap((polygon) => polygon.map(ringToPath)).join(' ');
  fetch('assets/data/ne_110m_land.geojson').then((response) => {
    if (!response.ok) throw new Error(`Map data failed: ${response.status}`);
    return response.json();
  }).then((data) => {
    const land = data.features.map((feature) => geometryToPath(feature.geometry)).join(' ');
    network.insertAdjacentHTML('afterbegin', `<svg class="global-svg" viewBox="0 0 520 300" role="img" aria-labelledby="global-map-title global-map-desc"><title id="global-map-title">Example international commerce connections anchored in Africa</title><desc id="global-map-desc">A Natural Earth world outline with example paths between Lagos and international customer locations. It does not indicate payment availability.</desc><defs><radialGradient id="africaGlow"><stop stop-color="#4f7fff" stop-opacity=".34"/><stop offset="1" stop-color="#2059e8" stop-opacity="0"/></radialGradient></defs><circle class="africa-glow" cx="265" cy="153" r="46" fill="url(#africaGlow)"/><path class="global-land" fill-rule="evenodd" d="${land}"/><g class="global-routes"><path id="route-london" d="M265 139 Q258 93 260 65"/><path id="route-new-york" d="M265 139 Q190 86 154 100"/><path id="route-dubai" d="M265 139 Q312 105 340 105"/><circle class="route-signal signal-one" r="3"/><circle class="route-signal signal-two" r="3"/><circle class="route-signal signal-three" r="3"/></g><circle class="lagos-anchor" cx="265" cy="139" r="5"/><circle class="destination" cx="260" cy="65" r="3"/><circle class="destination" cx="154" cy="100" r="3"/><circle class="destination" cx="340" cy="105" r="3"/></svg>`);
  }).catch(() => network.classList.add('map-unavailable'));
}

const channelContent = {
  qr: { title: 'QR code', text: 'Scan the same checkout URL in person.', preview: '<span class="meta">IN-PERSON REPRESENTATION</span><strong>Lagos Grand Hotel</strong><span>Guest accommodation · NGN 150,000</span><code>LGH-2811</code>' },
  sms: { title: 'SMS link', text: 'Share the same checkout URL by SMS.', preview: '<span class="meta">SMS MESSAGE</span><div class="sms-bubble">Payment request: NGN 150,000<br><code>pay.xborderos.com/LGH-2811</code></div>' },
  email: { title: 'Email request', text: 'Share the same billing session by email.', preview: '<span class="meta">EMAIL REQUEST</span><strong>Guest accommodation</strong><span>Lagos Grand Hotel · NGN 150,000</span><code>Open secure checkout</code>' },
  whatsapp: { title: 'WhatsApp link', text: 'Share the checkout URL in a conversation.', preview: '<span class="meta">WHATSAPP MESSAGE</span><div class="wa-bubble">Your payment request is ready.<br><b>NGN 150,000</b><br><code>pay.xborderos.com/LGH-2811</code></div>' },
  link: { title: 'Direct link', text: 'Copy the checkout URL and share it anywhere.', preview: '<span class="meta">SECURE CHECKOUT URL</span><div class="link-preview"><code>pay.xborderos.com/LGH-2811</code><button class="copy-link-button" type="button">Copy link</button></div><span class="copy-feedback" role="status"></span>' }
};
const channelPanel = document.querySelector('[data-channel-panel]');
const channelTitle = document.querySelector('[data-channel-title]');
const channelText = document.querySelector('[data-channel-text]');
const channelQr = document.querySelector('.channel-qr');
const channelMessage = document.querySelector('.channel-message');
let channelTimer = 0;
let channelToken = 0;
let channelAutoTimer = 0;
let channelAutoIndex = 0;
let channelVisible = false;
const autoChannels = ['qr', 'sms', 'email', 'whatsapp', 'link'];
const copyCheckoutLink = async (button) => {
  const feedback = button.closest('.channel-message')?.querySelector('.copy-feedback');
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText('https://pay.xborderos.com/LGH-2811');
    button.textContent = 'Copied';
    if (feedback) feedback.textContent = 'Checkout link copied.';
  } catch {
    button.textContent = 'Copy failed';
    if (feedback) feedback.textContent = 'Clipboard access was unavailable. Select the URL to copy it manually.';
  }
  window.setTimeout(() => { if (button.isConnected) button.textContent = 'Copy link'; }, 1800);
};
const renderChannel = (channel, immediate = false) => {
  const content = channelContent[channel];
  if (!content || !channelPanel || !channelTitle || !channelText || !channelMessage) return;
  const token = ++channelToken;
  clearTimeout(channelTimer);
  document.querySelectorAll('[data-channel]').forEach((button) => {
    const selected = button.dataset.channel === channel;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  channelPanel.classList.toggle('changing', !immediate);
  channelTimer = window.setTimeout(() => {
    if (token !== channelToken) return;
    channelTitle.textContent = content.title;
    channelText.textContent = content.text;
    channelQr.hidden = channel !== 'qr';
    channelMessage.className = `channel-message channel-${channel}`;
    channelMessage.innerHTML = content.preview;
    channelMessage.querySelector('.copy-link-button')?.addEventListener('click', (event) => copyCheckoutLink(event.currentTarget));
    channelPanel.classList.remove('changing');
  }, immediate ? 0 : 160);
};
const startChannelRotation = () => {
  clearInterval(channelAutoTimer);
  if (!channelVisible || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  channelAutoTimer = window.setInterval(() => {
    channelAutoIndex = (channelAutoIndex + 1) % autoChannels.length;
    renderChannel(autoChannels[channelAutoIndex]);
  }, 3200);
};
document.querySelectorAll('[data-channel]').forEach((button) => button.addEventListener('click', () => {
  channelAutoIndex = autoChannels.indexOf(button.dataset.channel);
  renderChannel(button.dataset.channel);
  startChannelRotation();
}));
if (channelPanel) {
  const reset = document.createElement('button');
  reset.className = 'demo-reset';
  reset.type = 'button';
  reset.textContent = 'Reset preview';
  reset.addEventListener('click', () => { channelAutoIndex = 0; renderChannel('qr', true); document.dispatchEvent(new CustomEvent('xborder:reset-demo')); startChannelRotation(); });
  channelPanel.append(reset);
  renderChannel('qr', true);
  const stage = channelPanel.closest('.channel-stage');
  if (stage) new IntersectionObserver(([entry]) => { channelVisible = entry.isIntersecting; startChannelRotation(); }, { threshold: 0.35 }).observe(stage);
}

const observed = document.querySelectorAll('.journey,.workspace-demo');
observed.forEach((node) => node.classList.add('motion-ready'));
const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('is-visible');
  if (entry.target.matches('.journey')) entry.target.querySelectorAll('article').forEach((article) => article.classList.add('is-visible'));
  revealObserver.unobserve(entry.target);
}), { threshold: 0.2 });
observed.forEach((node) => revealObserver.observe(node));
const continuousSections = document.querySelectorAll('.network,.infrastructure');
const activityObserver = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.classList.toggle('motion-inactive', !entry.isIntersecting)), { threshold: 0.05 });
continuousSections.forEach((node) => activityObserver.observe(node));
document.addEventListener('visibilitychange', () => {
  continuousSections.forEach((node) => node.classList.toggle('tab-hidden', document.hidden));
  startChannelRotation();
});
