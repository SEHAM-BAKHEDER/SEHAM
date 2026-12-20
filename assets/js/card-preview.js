(() => {
 const trigger=document.querySelector('.nav-actions a.digital-card-button');
 if(!trigger||!HTMLDialogElement.prototype.showModal)return;
 const dialog=document.createElement('dialog');
 dialog.className='card-preview-dialog';
 dialog.setAttribute('aria-label','بطاقة الأعمال الرقمية');
 dialog.innerHTML='<div class="preview-bar"><strong data-preview-title>بطاقة الأعمال الرقمية</strong><button type="button" class="dialog-close" aria-label="إغلاق">×</button></div><iframe title="بطاقة الأعمال الرقمية"></iframe><a class="preview-page-link" href="business-card.html">فتح صفحة البطاقة</a>';
 document.body.append(dialog);
 const frame=dialog.querySelector('iframe');
 const close=()=>dialog.close();
 trigger.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const en=document.documentElement.lang==='en';
  dialog.querySelector('[data-preview-title]').textContent=en?'Digital business card':'بطاقة الأعمال الرقمية';
  dialog.querySelector('.preview-page-link').textContent=en?'Open card page':'فتح صفحة البطاقة';
  const source='business-card.html?embed=1&lang='+(en?'en':'ar');
  if(frame.getAttribute('src')!==source)frame.src=source;
  dialog.showModal();
 });
 dialog.querySelector('button').addEventListener('click',close);
 dialog.addEventListener('click',e=>{if(e.target===dialog)close()});
 window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||!e.data||e.data.type!=='seham-card-preview')return;
  if(e.data.close){close();return}
  if(Number.isFinite(e.data.height))frame.style.height=Math.min(1100,Math.max(250,e.data.height))+'px';
 });
})();
