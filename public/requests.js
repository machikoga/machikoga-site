
(()=>{
const box=document.querySelector('.mkbox');
if(!box)return;
const incoming=new URLSearchParams(location.search).get('src');
const src=['qr','line','instagram','referral','lp','home','price','story','card','event','flyer'].includes(incoming)?incoming:'web';
box.querySelectorAll('a[data-mk]').forEach(a=>{
 const u=new URL(a.href);
 u.searchParams.set('src',src==='web'?box.dataset.origin:src);
 a.href=u.href;
});
document.querySelectorAll('a[data-consult]').forEach(a=>{
 const u=new URL(a.href);
 if(src!=='web')u.searchParams.set('src',src);
 a.href=u.href;
});
function focusProduct(){
 const el=document.getElementById(location.hash.slice(1));
 if(el&&box.contains(el)&&el.tagName==='DETAILS'){
 el.closest('.mkcategory').open=true;
 el.open=true;
 requestAnimationFrame(()=>el.scrollIntoView({block:'start'}));
 }
}
box.querySelectorAll('.mkcategory>summary').forEach(summary=>{
 summary.addEventListener('click',()=>requestAnimationFrame(()=>{
  if(summary.parentElement.open)summary.parentElement.scrollIntoView({block:'nearest'});
 }));
});
focusProduct();window.addEventListener('hashchange',focusProduct);
box.querySelectorAll('.mkgo').forEach(a=>{
 const code='MK-'+Array.from(crypto.getRandomValues(new Uint8Array(5)),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
 const u=new URL(a.href);
 u.searchParams.set('entry.851230618',code+' / '+src+' / '+box.dataset.origin);
 a.href=u.href;
 a.nextElementSibling.textContent='照合番号 '+code+'（写真を送る際にお控えください）';
});
})();
