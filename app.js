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
