document.documentElement.classList.remove('no-js');
const m=document.querySelector('.menu'),n=document.getElementById('nav');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'});
document.querySelectorAll('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{
  e.preventDefault();
  const lines=[f.dataset.wa];
  new FormData(f).forEach((v,k)=>{v=v.trim();if(v)lines.push(k+': '+v)});
  const url='https://wa.me/919493996995?text='+encodeURIComponent(lines.join('\n'));
  const s=f.querySelector('.status');
  s.innerHTML='WhatsApp is opening. Press send there to complete your enquiry. <a>Open WhatsApp</a>';
  s.querySelector('a').href=url;
  window.open(url,'_blank','noopener');
}));
