const motionStyles=document.createElement('link');
motionStyles.rel='stylesheet';
motionStyles.href='motion-icons.css';
document.head.append(motionStyles);

const iconPaths = {
  qr:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14h1v2"/>',
  sms:'<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/><path d="M8 10h8M8 14h5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  whatsapp:'<path d="M20 11.5a8 8 0 0 1-11.8 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z"/><path d="M8.5 8.5c.7 3 2 4.3 5 5"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1"/>',
  request:'<path d="M6 2h9l4 4v16H6z"/><path d="M14 2v5h5M9 12h6M9 16h6"/>',
  store:'<path d="M4 10v11h16V10M3 10l2-7h14l2 7"/><path d="M8 21v-6h8v6M3 10c1.5 2 3.5 2 5 0 1.5 2 3.5 2 5 0 1.5 2 3.5 2 5 0 1 1.3 2 1.3 3 0"/>',
  remote:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 18h6M8 6h8M12 10v4M10 12h4"/>',
  checkout:'<path d="M4 5h16v14H4z"/><path d="M4 9h16M8 14h3"/>',
  verify:'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  receipt:'<path d="M5 3h14v19l-3-2-4 2-4-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  hotel:'<path d="M4 21V5h12v16M16 10h4v11M8 9h1M12 9h1M8 13h1M12 13h1M8 17h5"/>',
  restaurant:'<path d="M6 3v8M3 3v5a3 3 0 0 0 6 0V3M6 11v10M16 3v18M16 3c4 2 5 7 0 10"/>',
  health:'<path d="M12 21s-8-4.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.5-8 11-8 11Z"/><path d="M9 12h6M12 9v6"/>',
  retail:'<path d="M6 2h12l3 6-9 14L3 8z"/><path d="M3 8h18M9 2 7 8l5 14 5-14-2-6"/>',
  travel:'<path d="M22 2 9 15M22 2l-6 19-4-8-8-4z"/>',
  service:'<circle cx="12" cy="8" r="4"/><path d="M4 22c0-5 3.5-8 8-8s8 3 8 8M19 4l2 2M5 4 3 2"/>',
  shield:'<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-5"/>',
  code:'<path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  settlement:'<path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18M12 3l9 5H3z"/>',
  pause:'<rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/>',
  play:'<path d="m7 4 13 8-13 8z"/>'
};

const svgIcon = (name, className='') => `<svg class="xb-icon ${className}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.verify}</svg>`;

const channelIcons={qr:'qr',sms:'sms',email:'mail',whatsapp:'whatsapp',link:'link'};
document.querySelectorAll('[data-channel]').forEach(button=>button.insertAdjacentHTML('afterbegin',svgIcon(channelIcons[button.dataset.channel])));

document.querySelectorAll('.experience-duo article').forEach((article,index)=>article.insertAdjacentHTML('afterbegin',`<span class="experience-icon">${svgIcon(index?'remote':'store','xb-icon-lg')}</span>`));
const journeyIcons=['request','link','checkout','receipt'];
document.querySelectorAll('.journey article').forEach((article,index)=>article.insertAdjacentHTML('afterbegin',`<span class="journey-icon">${svgIcon(journeyIcons[index])}</span>`));
const industryIcons=['hotel','restaurant','health','retail','travel','service'];
document.querySelectorAll('.industry-grid article').forEach((article,index)=>article.insertAdjacentHTML('afterbegin',svgIcon(industryIcons[index],'industry-icon')));
document.querySelectorAll('.security-list span').forEach(span=>span.insertAdjacentHTML('afterbegin',svgIcon('shield')));
document.querySelectorAll('.infrastructure>div:first-child span').forEach((span,index)=>span.insertAdjacentHTML('afterbegin',svgIcon(['qr','sms','link'][index])));
document.querySelectorAll('.infrastructure>div:last-of-type span').forEach((span,index)=>span.insertAdjacentHTML('afterbegin',svgIcon(index===2?'globe':'settlement')));
document.querySelectorAll('.pricing-section li').forEach(item=>item.insertAdjacentHTML('afterbegin',svgIcon('verify')));

const prefersReduced=matchMedia('(prefers-reduced-motion: reduce)');
const hero=document.querySelector('.hero-product');
if(hero){
  hero.insertAdjacentHTML('beforeend',`<div class="hero-generated-link"><small>Secure checkout URL generated</small><strong>pay.xborderos.com/LGH-2811</strong></div><div class="hero-motion-caption"><i></i><span>Illustrative sequence · Creating payment request</span></div><button class="hero-motion-control" type="button" aria-pressed="false">${svgIcon('pause')} Pause animation</button>`);
  const steps=['Creating payment request','Amount, currency and reference ready','Secure checkout URL generated','Distribution options available','Shared through WhatsApp','Customer checkout active','Provider-hosted payment in progress','Verified payment confirmation','Digital receipt available'];
  const caption=hero.querySelector('.hero-motion-caption span');
  const control=hero.querySelector('.hero-motion-control');
  let step=0,paused=false,timer;
  const render=()=>{hero.className=hero.className.replace(/motion-step-\d+/g,'').trim();hero.classList.add(`motion-step-${step+1}`);caption.textContent=`Illustrative sequence · ${steps[step]}`;};
  const start=()=>{clearInterval(timer);if(!prefersReduced.matches&&!paused)timer=setInterval(()=>{step=(step+1)%steps.length;render();},1400)};
  control.addEventListener('click',()=>{paused=!paused;control.setAttribute('aria-pressed',String(paused));control.innerHTML=`${svgIcon(paused?'play':'pause')} ${paused?'Play':'Pause'} animation`;start();});
  prefersReduced.addEventListener?.('change',start);render();start();
}

const network=document.querySelector('.network');
if(network){
  network.insertAdjacentHTML('afterbegin',`<svg class="global-svg" viewBox="0 0 520 400" aria-label="Illustrative international commerce routes connected to Africa" role="img"><path class="global-land" d="M42 72 95 45l65 18 30 44-26 35-55-7-40 25-30-34zM204 46l72-25 57 24-12 46-50 20-30-28zM355 44l95 10 39 50-32 42-69-19-39-42zM365 160l64 17 38 74-48 39-42-35-26-61zM66 226l76-23 61 43-22 78-73 28-48-53z"/><path class="global-africa" d="M286 155 349 163l34 54-25 82-39 52-27-70-35-52z"/><path class="global-route" d="M70 85Q220 35 330 210"/><path class="global-route" d="M455 90Q410 140 330 210"/><path class="global-route" d="M95 320Q230 300 330 210"/><circle class="global-signal signal-a" r="4"/><circle class="global-signal signal-b" r="4"/><circle class="global-signal signal-c" r="4"/></svg>`);
}

const channelPreviews={
 qr:`<div class="message-preview"><span class="meta">IN-PERSON REQUEST</span><strong>Lagos Grand Hotel</strong><span>Guest accommodation · NGN 150,000</span><code>LGH-2811</code></div>`,
 sms:`<div class="message-preview"><span class="meta">MESSAGES · SIMULATED</span><div class="sms-bubble">Lagos Grand Hotel sent a payment request for NGN 150,000.<br><code>pay.xborderos.com/LGH-2811</code></div></div>`,
 email:`<div class="message-preview email-preview"><span class="meta">PAYMENT REQUEST EMAIL · SIMULATED</span><strong>Guest accommodation</strong><span>Lagos Grand Hotel · NGN 150,000</span><code>Open secure checkout</code></div>`,
 whatsapp:`<div class="message-preview"><span class="meta">WHATSAPP · SIMULATED</span><div class="wa-bubble">Your payment request is ready.<br><b>NGN 150,000</b><br><code>pay.xborderos.com/LGH-2811</code></div></div>`,
 link:`<div class="message-preview"><span class="meta">SECURE CHECKOUT URL</span><div class="link-preview"><code>pay.xborderos.com/LGH-2811</code><button class="copy-link-button" type="button">Copy</button></div></div>`
};
const channelMessage=document.querySelector('.channel-message');
const updateChannelPreview=channel=>{if(!channelMessage)return;channelMessage.style.opacity='0';channelMessage.style.transform='translateY(4px)';setTimeout(()=>{channelMessage.innerHTML=channelPreviews[channel];channelMessage.style.opacity='1';channelMessage.style.transform='none';channelMessage.querySelector('.copy-link-button')?.addEventListener('click',event=>{event.currentTarget.textContent='Copied';setTimeout(()=>event.currentTarget.textContent='Copy',1400);});},140)};
document.querySelectorAll('[data-channel]').forEach(button=>button.addEventListener('click',()=>updateChannelPreview(button.dataset.channel)));
updateChannelPreview('qr');

const observed=document.querySelectorAll('.journey,.workspace-demo');
observed.forEach(node=>node.classList.add('motion-ready'));
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');if(entry.target.matches('.journey'))entry.target.querySelectorAll('article').forEach(article=>article.classList.add('is-visible'));observer.unobserve(entry.target);}}),{threshold:.25});
observed.forEach(node=>observer.observe(node));
