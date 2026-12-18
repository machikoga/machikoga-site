(()=>{
const q=new URLSearchParams(location.search),id=k=>document.getElementById(k);
const sources={instagram:'Instagram',story:'ストーリーズ',line:'公式LINE',web:'公式サイト',lp:'総合LP',qr:'QR',card:'名刺',event:'講習会',flyer:'チラシ',referral:'ご紹介',home:'トップ',price:'料金表'};
const src=Object.prototype.hasOwnProperty.call(sources,q.get('src'))?q.get('src'):'web';
const paths=["banner", "navimachi", "lesson", "banner", "banner", "navimachi", "navimachi", "navimachi", "pricing", "instagram", "support", "support", "support", "support", "lesson", "support"];
const item=id('item'),opt=id('opt');
const goals=id('goals'),choices=Array.from(goals.querySelectorAll('input'));
const groups=Array.from(item.querySelectorAll('optgroup'));
const initial=q.get('item');
const group=groups.find(g=>Array.from(g.children).some(o=>o.value===initial));
let category=group?.label||choices[0].value;
function choose(label,selected=''){
 category=label;
 const current=groups.find(g=>g.label===category);
 item.replaceChildren(new Option('サービスは相談して決める',''));
 if(current)item.append(...Array.from(current.children,o=>o.cloneNode(true)));
 item.value=selected;
 id('service').hidden=!current;
 opt.checked=false;
}
goals.hidden=false;
for(const radio of choices){
 radio.checked=radio.value===category;
 radio.onchange=()=>{if(radio.checked){choose(radio.value);update()}};
}
choose(category,group?initial:'');
function update(){
 const n=item.value;
 const target=n===''?'index.html?src='+src+'#requests':paths[n]+'.html?src='+src+'#mk'+n;
 id('apply').href=target;
 opt.parentElement.hidden=n==='';
 const topic=n!==''?item.selectedOptions[0].textContent:category===choices[0].value?'相談しながら決めたいです':category+'について相談したいです';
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