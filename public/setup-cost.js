(()=>{
 const panel=document.getElementById('setup-cost');
 if(!panel)return;
 const total=panel.querySelector('output');
 function refresh(){
  const amount=[...panel.querySelectorAll('input:checked')].reduce((sum,item)=>sum+Number(item.value),0);
  total.textContent=amount.toLocaleString('ja-JP')+'円';
 }
 panel.addEventListener('change',refresh);
 window.addEventListener('pageshow',refresh);
 refresh();
})();
