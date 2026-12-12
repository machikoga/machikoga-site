(()=>{
const q=new URLSearchParams(location.search),id=k=>document.getElementById(k);
const sources={instagram:'Instagram',story:'ストーリーズ',line:'公式LINE',web:'公式サイト',lp:'総合LP',qr:'QR',card:'名刺',event:'講習会',flyer:'チラシ',referral:'ご紹介',home:'トップ',price:'料金表'};
const src=Object.prototype.hasOwnProperty.call(sources,q.get('src'))?q.get('src'):'web';
const paths=["banner", "navimachi", "lesson", "banner", "banner", "navimachi", "navimachi", "navimachi", "pricing", "instagram", "support", "support", "support", "support", "lesson", "support"];
const item=id('item'),opt=id('opt');
if(paths.some((_,i)=>String(i)===q.get('item')))item.value=q.get('item');
function update(){
 const n=item.value;
 const target=n===''?'index.html?src='+src+'#requests':paths[n]+'.html?src='+src+'#mk'+n;
 id('apply').href=target;
 const topic=n===''?'未定':item.selectedOptions[0].textContent;
 const via={banner:'広告',pricing:'料金',support:'制作',instagram:'Instagram支援',lesson:'講習',navimachi:'ナビまち'};
 const from=Object.prototype.hasOwnProperty.call(via,q.get('via'))?'・'+via[q.get('via')]:'';
 const msgs={
 shop:(opt.checked?'【商品案内希望】':'【集客相談】')+topic+'\n店舗・団体名：\n相談したいこと：',
 client:'【契約中のご連絡】\n店舗・団体名：\n照合番号（あれば）：\nご用件：',
 town:'【地域情報】小金井の地域情報について連絡します。\n内容：',
 other:id('stop').checked?'【案内停止】今後の商品案内の停止を希望します。':'【お問い合わせ】\n内容：'};
 for(const [k,msg] of Object.entries(msgs)){
 const el=id(k),body=msg+'\n（入口：'+sources[src]+from+'）';
 el.querySelector('pre').textContent=body;
 el.querySelector('.go').href='https://line.me/R/oaMessage/%40machikoga/?'+encodeURIComponent(body);
 const b=el.querySelector('button');b.hidden=false;b.textContent='文面をコピー';
 b.onclick=async()=>{try{await navigator.clipboard.writeText(body);b.textContent='コピーしました'}catch{b.textContent='上の文面を選択してコピーしてください'}};
 }
}
item.onchange=()=>{opt.checked=false;update()};
opt.onchange=id('stop').onchange=update;
update();
const key=item.value!==''?'shop':q.get('purpose');
if(['shop','client','town','other'].includes(key)){
 const el=id(key);el.parentNode.insertBefore(el,document.querySelector('details'));el.open=true;
}
})();