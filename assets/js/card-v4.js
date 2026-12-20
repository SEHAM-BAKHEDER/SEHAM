(() => {
 const C=window.SEHAM_CONFIG;
 const words={
  ar:{profile:'الملف المهني',eyebrow:'SEHAM DIGITAL PROFILE',title:'بطاقة الأعمال الرقمية',hint:'بطاقة واحدة بوجهين. اقلبها لاستكشاف الخدمات.',motto:'الدقة · السرعة · الكفاءة',role:'تقنية المعلومات الصحية والبرمجيات والحلول التعليمية',education:'التعليم',technology:'التقنية',innovation:'الابتكار',linkedin:'الملف على LinkedIn',scan:'امسح لفتح الملف',save:'حفظ الاتصال',services:'خدماتي',portfolio:'معرض الأعمال',cv:'السيرة الذاتية',areas:'مجالات العمل',contact:'تواصل عبر واتساب',request:'طلب خدمة',back:'العودة إلى البطاقة',flip:'اقلب البطاقة',download:'تحميل صورة البطاقة',svg:'تحميل SVG',qr:'تحميل QR',list:['تقنية المعلومات الصحية والمختبرات','تطوير البرمجيات والويب','الذكاء الاصطناعي والبيانات','التعليم والتدريب المهني','الاستشارات التقنية والبحث','الدعم الفني والشبكات','التعليم الإلكتروني','إدارة المشاريع']},
  en:{profile:'Professional profile',eyebrow:'SEHAM DIGITAL PROFILE',title:'Digital business card',hint:'One card, two sides. Flip it to explore services.',motto:'Accuracy · Speed · Efficiency',role:'Healthcare IT, Software & Educational Solutions',education:'Education',technology:'Technology',innovation:'Innovation',linkedin:'LinkedIn profile',scan:'Scan to open profile',save:'Save contact',services:'My services',portfolio:'Portfolio',cv:'My CV',areas:'Practice areas',contact:'Contact on WhatsApp',request:'Request a service',back:'Return to card',flip:'Flip card',download:'Download card image',svg:'Download SVG',qr:'Download QR',list:['Healthcare IT & laboratories','Software & web development','AI & data','Education & professional training','Technical consulting & research','Technical support & networks','E-learning','Project management']}
 };
 const params=new URLSearchParams(location.search),embedded=params.get('embed')==='1';
 if(embedded)document.documentElement.classList.add('is-embedded');
 let lang=(embedded&&['ar','en'].includes(params.get('lang'))?params.get('lang'):localStorage.getItem('seham-language'))||'ar',flipped=false;
 const turner=document.querySelector('#card-turner'),front=document.querySelector('.card-front'),back=document.querySelector('.card-back');
 function setLanguage(l){
  lang=l;localStorage.setItem('seham-language',l);document.documentElement.lang=l;document.documentElement.dir=l==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-c]').forEach(el=>el.textContent=words[l][el.dataset.c]||el.textContent);
  document.querySelector('[data-language]').textContent=l==='ar'?'English':'العربية';
  document.querySelector('[data-name]').textContent=C.name[l];
  document.querySelector('[data-location]').textContent=C.location[l];
  document.querySelector('#card-services').replaceChildren(...words[l].list.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  document.querySelector('[data-whatsapp]').href='https://wa.me/'+C.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(l==='ar'?'مرحباً سهام، أود الاستفسار عن خدماتك التقنية.':'Hello Seham, I would like to ask about your services.');
  document.title=l==='ar'?'سهام | البطاقة الرقمية':'Seham | Digital business card';
 }
 function flip(){
  flipped=!flipped;turner.classList.toggle('is-flipped',flipped);
  front.inert=flipped;back.inert=!flipped;
  document.querySelector('#main-flip').setAttribute('aria-pressed',String(flipped));
  if(flipped)back.querySelector('[data-flip]').focus({preventScroll:true});
  else document.querySelector('#main-flip').focus({preventScroll:true});
 }
 document.querySelectorAll('[data-flip]').forEach(b=>b.addEventListener('click',flip));
 document.querySelector('[data-language]').addEventListener('click',()=>setLanguage(lang==='ar'?'en':'ar'));
 document.querySelector('[data-phone]').href='tel:'+C.phone;
 document.querySelector('[data-email]').href='mailto:'+C.email;
 document.querySelector('[data-phone-text]').textContent=C.phone;
 document.querySelector('[data-email-text]').textContent=C.email;
 const link=document.querySelector('[data-linkedin]');link.href=C.linkedin;link.target='_blank';link.rel='noopener noreferrer';
 const vcard='BEGIN:VCARD\nVERSION:3.0\nFN:'+C.name.en+'\nTITLE:'+C.title.en+'\nEMAIL:'+C.email+'\nTEL;TYPE=CELL:'+C.phone+'\nADR:;;Jeddah;;;Saudi Arabia\nURL:'+C.website+'\nEND:VCARD';
 document.querySelector('[data-vcard]').href=URL.createObjectURL(new Blob([vcard],{type:'text/vcard'}));
 setLanguage(lang);
 if(embedded){
  const report=()=>parent.postMessage({type:'seham-card-preview',height:Math.ceil(document.body.getBoundingClientRect().height)},'*');
  new ResizeObserver(report).observe(document.body);
  window.addEventListener('load',report);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')parent.postMessage({type:'seham-card-preview',close:true},'*')});
  document.querySelectorAll('a[href^="index.html"]').forEach(a=>a.target='_top');
  report();
 }
})();
