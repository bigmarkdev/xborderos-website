const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#main-nav');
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

// Product preview: everything stays in the browser and no message or payment
// request is sent to an external service.
const demoFlow = document.querySelector('.unified-flow');
const requestButton = document.querySelector('.console-body button');
const checkoutButton = document.querySelector('.checkout-device .device-body button');

if (demoFlow && requestButton && checkoutButton) {
  const progress = document.createElement('div');
  progress.className = 'demo-progress';
  progress.setAttribute('role', 'status');
  progress.setAttribute('aria-live', 'polite');
  progress.innerHTML = '<i></i><span>Example payment request · No message has been sent</span>';
  demoFlow.append(progress);

  const dialog = document.createElement('div');
  dialog.className = 'demo-dialog';
  dialog.hidden = true;
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-label', 'Customer checkout preview');
  dialog.innerHTML = `<div class="demo-dialog-card">
    <button class="demo-close" type="button" aria-label="Close checkout preview">×</button>
    <div class="checkout-view">
      <small>Customer checkout</small>
      <h4>Guest accommodation</h4><p>Lagos Grand Hotel · LGH-2811</p>
      <div class="demo-dialog-summary"><span>Total <strong>NGN 150,000</strong></span><span>Validity <strong>14:52 remaining</strong></span><span>Method <strong>Eligible cards</strong></span></div>
      <div class="demo-dialog-actions"><button class="simulate-payment" type="button">Preview payment confirmation</button><button class="secondary close-demo" type="button">Return to payment request</button></div>
    </div>
    <div class="receipt-view" hidden>
      <span class="receipt-check">✓</span><small>Verified payment confirmation</small><h4>Payment confirmed</h4><p>Digital receipt preview</p>
      <dl><div><dt>Merchant</dt><dd>Lagos Grand Hotel</dd></div><div><dt>Amount</dt><dd>NGN 150,000</dd></div><div><dt>Description</dt><dd>Guest accommodation</dd></div><div><dt>Reference</dt><dd>LGH-2811</dd></div><div><dt>Status</dt><dd>Verified</dd></div></dl>
      <div class="demo-dialog-actions"><button class="secondary close-demo" type="button">Close receipt</button></div>
    </div>
  </div>`;
  demoFlow.append(dialog);
  checkoutButton.disabled = true;

  const setDialog = (open) => {
    dialog.hidden = !open;
    if (open) dialog.querySelector('.demo-close')?.focus();
    else checkoutButton.focus();
  };

  requestButton.addEventListener('click', () => {
    progress.classList.add('ready');
    progress.querySelector('span').textContent = 'Payment request created · LGH-2811';
    requestButton.textContent = 'Payment request ready';
    checkoutButton.textContent = 'Open customer checkout';
    checkoutButton.disabled = false;
  });
  checkoutButton.addEventListener('click', () => setDialog(true));
  dialog.querySelector('.simulate-payment')?.addEventListener('click', () => {
    dialog.querySelector('.checkout-view').hidden = true;
    dialog.querySelector('.receipt-view').hidden = false;
    progress.querySelector('span').textContent = 'Verified payment confirmation';
  });
  dialog.querySelectorAll('.close-demo,.demo-close').forEach((button) => button.addEventListener('click', () => setDialog(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.hidden) setDialog(false);
  });
  document.addEventListener('xborder:reset-demo', () => {
    progress.classList.remove('ready');
    progress.querySelector('span').textContent = 'Example payment request · No message has been sent';
    requestButton.textContent = 'Create payment request';
    checkoutButton.textContent = 'Pay securely';
    checkoutButton.disabled = true;
    dialog.querySelector('.checkout-view').hidden = false;
    dialog.querySelector('.receipt-view').hidden = true;
    dialog.hidden = true;
  });
}

import('./motion.js');
