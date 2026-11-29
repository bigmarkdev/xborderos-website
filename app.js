const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');
const heroSupport = document.querySelector('.phase-hero-copy > p:not(.phase-eyebrow)');
if (heroSupport) heroSupport.textContent = 'Create secure payment requests, share them with customers anywhere, and get paid through one seamless digital checkout experience.';

menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const channelContent = {
  qr: ['QR code', 'Scan the checkout URL in person.'],
  sms: ['SMS link', 'Copy the same checkout URL into an SMS.'],
  email: ['Email request', 'Share the billing session by email.'],
  whatsapp: ['WhatsApp link', 'Share the checkout URL in a conversation.'],
  link: ['Direct link', 'Copy and share the checkout URL anywhere.'],
};

const channelCard = document.querySelector('[data-channel-panel]');
const channelTitle = document.querySelector('[data-channel-title]');
const channelText = document.querySelector('[data-channel-text]');
const channelQr = document.querySelector('.channel-qr');

document.querySelectorAll('[data-channel]').forEach((button) => {
  button.addEventListener('click', () => {
    const channel = button.dataset.channel;
    const content = channelContent[channel];
    if (!content || !channelCard || !channelTitle || !channelText) return;
    document.querySelectorAll('[data-channel]').forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    channelCard.classList.add('changing');
    window.setTimeout(() => {
      channelTitle.textContent = content[0];
      channelText.textContent = content[1];
      if (channelQr) channelQr.hidden = channel !== 'qr';
      channelCard.classList.remove('changing');
    }, 140);
  });
});

// Public product demonstration: everything stays in the browser and no message
// or payment request is sent to an external service.
const demoFlow = document.querySelector('.unified-flow');
const requestButton = document.querySelector('.console-body button');
const checkoutButton = document.querySelector('.checkout-device .device-body button');

if (demoFlow && requestButton && checkoutButton) {
  const progress = document.createElement('div');
  progress.className = 'demo-progress';
  progress.setAttribute('role', 'status');
  progress.setAttribute('aria-live', 'polite');
  progress.innerHTML = '<i></i><span>Simulation ready · No request has been sent</span>';
  demoFlow.append(progress);

  const dialog = document.createElement('div');
  dialog.className = 'demo-dialog';
  dialog.hidden = true;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', 'Simulated customer checkout');
  dialog.innerHTML = `<div class="demo-dialog-card">
    <button class="demo-close" type="button" aria-label="Close simulated checkout">×</button>
    <div class="checkout-view">
      <small>Simulated customer checkout</small>
      <h4>Guest accommodation</h4><p>Lagos Grand Hotel · LGH-2811</p>
      <div class="demo-dialog-summary"><span>Total <strong>NGN 150,000</strong></span><span>Validity <strong>14:52 remaining</strong></span><span>Method <strong>Eligible cards</strong></span></div>
      <div class="demo-dialog-actions"><button class="simulate-payment" type="button">Simulate payment completion</button><button class="secondary close-demo" type="button">Return to demonstration</button></div>
    </div>
    <div class="receipt-view" hidden>
      <span class="receipt-check">✓</span><small>Verified payment confirmation · Simulation</small><h4>Payment confirmed</h4><p>Digital receipt</p>
      <dl><div><dt>Merchant</dt><dd>Lagos Grand Hotel</dd></div><div><dt>Amount</dt><dd>NGN 150,000</dd></div><div><dt>Description</dt><dd>Guest accommodation</dd></div><div><dt>Reference</dt><dd>LGH-2811</dd></div><div><dt>Status</dt><dd>Verified</dd></div></dl>
      <div class="demo-dialog-actions"><button class="secondary close-demo" type="button">Close receipt</button></div>
    </div>
  </div>`;
  demoFlow.append(dialog);

  const setDialog = (open) => {
    dialog.hidden = !open;
    if (open) dialog.querySelector('.demo-close')?.focus();
    else checkoutButton.focus();
  };

  requestButton.addEventListener('click', () => {
    progress.classList.add('ready');
    progress.querySelector('span').textContent = 'Payment request created · LGH-2811 · Simulated';
    requestButton.textContent = 'Payment request ready';
    checkoutButton.textContent = 'Open simulated checkout';
  });
  checkoutButton.addEventListener('click', () => setDialog(true));
  dialog.querySelector('.simulate-payment')?.addEventListener('click', () => {
    dialog.querySelector('.checkout-view').hidden = true;
    dialog.querySelector('.receipt-view').hidden = false;
    progress.querySelector('span').textContent = 'Verified payment confirmation · Simulated';
  });
  dialog.querySelectorAll('.close-demo,.demo-close').forEach((button) => button.addEventListener('click', () => setDialog(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.hidden) setDialog(false);
  });
}

document.querySelectorAll('.price-card').forEach((card) => {
  card.innerHTML = card.innerHTML
    .replaceAll('Launch entitlement', 'Free launch offer')
    .replaceAll('Activate free entitlement', 'Get started for free')
    .replaceAll('orchestration rate', 'platform transaction fee');
});

import('./motion.js');
