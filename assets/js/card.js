(() => {
  const C = window.SEHAM_CONFIG;
  const D = {
    ar: {
      brand:'بطاقة الأعمال الرقمية', fullProfile:'الملف المهني الكامل', eyebrow:'بطاقة الأعمال الرقمية', artEyebrow:'بطاقة جاهزة للمشاركة', artTitle:'تصميم البطاقة المصغّرة', artHint:'حمّلي الصورة وشاركيها في ملفك أو عبر وسائل التواصل.', downloadSVG:'تحميل صورة SVG', downloadPNG:'تحميل PNG عالي الدقة',
      title:'سهام سالم باخضر · بطاقة التواصل', hint:'استخدمي زر القلب لمشاهدة الجهة الخلفية، أو حمّلي جهة الاتصال وشاركي الملف.',
      frontLabel:'سهام · الملف المهني الرقمي', role:C.title.ar, areas:'البيانات والذكاء الاصطناعي · التعليم والتدريب',
      servicesHeading:'خدمات تقنية احترافية', qrLabel:'امسحي لفتح الملف المهني', qrNote:'يتطلب رابط النشر النهائي لتفعيل رمز QR.',
      flip:'اقلب البطاقة', cv:'عرض السيرة الذاتية', saveContact:'حفظ جهة الاتصال', share:'مشاركة',
      downloadQR:'تنزيل QR PNG', footer:'ملف مهني مستقل · جدة، السعودية',
      services:['تقنية المعلومات الصحية والمختبرات','تطوير البرمجيات والويب','الذكاء الاصطناعي والبيانات','التعليم والتدريب المهني','الاستشارات التقنية والبحث']
    },
    en: {
      brand:'DIGITAL BUSINESS CARD', fullProfile:'Full professional profile', eyebrow:'DIGITAL BUSINESS CARD', artEyebrow:'READY TO SHARE', artTitle:'Designed profile card', artHint:'Download the image and share it on your profile or social channels.', downloadSVG:'Download SVG image', downloadPNG:'Download high-resolution PNG',
      title:'Seham Salem Bakheder · Contact card', hint:'Flip the card to see the back, or download the contact and share the profile.',
      frontLabel:'SEHAM · PROFESSIONAL PROFILE', role:C.title.en, areas:'AI & Data · Education & Training',
      servicesHeading:'PROFESSIONAL TECHNOLOGY SERVICES', qrLabel:'Scan to open profile', qrNote:'Set the final published URL to enable the QR code.',
      flip:'Flip card', cv:'View CV', saveContact:'Save contact', share:'Share profile',
      downloadQR:'Download QR PNG', footer:'Independent professional profile · Jeddah, Saudi Arabia',
      services:['Healthcare IT & laboratories','Software & web development','AI & data','Education & professional training','Technical consulting & research']
    }
  };
  let lang=localStorage.getItem('seham-language')||'ar';
  const wa=message=>`https://wa.me/${C.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;
  const target=C.qrDestination||C.website||(location.protocol==='https:'?new URL('index.html',location.href).href:'');
  function setLang(value){
    lang=value;localStorage.setItem('seham-language',lang);document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
    document.querySelectorAll('[data-c]').forEach(el=>el.textContent=D[lang][el.dataset.c]||el.textContent);
    document.querySelector('[data-card-lang]').textContent=lang==='ar'?'English':'العربية';
    document.querySelector('[data-card-name]').textContent=C.name[lang];document.querySelector('[data-card-degree]').textContent=C.degree[lang];
    document.querySelectorAll('[data-card-location]').forEach(el=>el.textContent=C.location[lang]);
    document.querySelectorAll('[data-card-wa]').forEach(el=>el.href=wa(lang==='ar'?'مرحباً سهام، أود الاستفسار عن خدماتك التقنية.':'Hello Seham, I would like to ask about your technology services.'));
    document.querySelector('#flip-services').replaceChildren(...D[lang].services.map(name=>{const li=document.createElement('li');li.textContent=name;return li}));
    if(!target)document.querySelectorAll('.qr-caption').forEach(el=>el.textContent=D[lang].qrNote);
    document.title=lang==='ar'?'سهام | بطاقة الأعمال الرقمية':'Seham | Digital Business Card';
  }
  document.querySelector('[data-card-lang]').addEventListener('click',()=>setLang(lang==='ar'?'en':'ar'));
  document.querySelector('[data-flip]').addEventListener('click',()=>document.querySelector('#flip-card').classList.toggle('is-flipped'));
  document.querySelectorAll('[data-card-phone]').forEach(el=>el.href=`tel:${C.phone}`);
  document.querySelectorAll('[data-card-email]').forEach(el=>el.href=`mailto:${C.email}`);
  document.querySelectorAll('[data-card-linkedin]').forEach(el=>{el.href=C.linkedin;el.target='_blank';el.rel='noopener noreferrer'});
  if(target){
    document.querySelectorAll('[data-card-qr]').forEach(img=>{img.onload=()=>{img.classList.add('loaded');img.style.visibility='visible'};img.onerror=()=>img.classList.remove('loaded');img.src='assets/qr/seham-profile-qr.png'});
    document.querySelectorAll('[data-card-qr-download]').forEach(a=>a.href='assets/qr/seham-profile-qr.png');
  }else document.querySelectorAll('[data-card-qr-download]').forEach(a=>a.setAttribute('aria-disabled','true'));
  const vcard=`BEGIN:VCARD\nVERSION:3.0\nFN:Seham Salem Bakheder\nTITLE:M.Sc. Computer Science & Information Technology\nEMAIL:${C.email}\nTEL;TYPE=CELL:${C.phone}\nADR:;;Jeddah;;;Saudi Arabia\nURL:${C.website||C.linkedin}\nEND:VCARD`;
  document.querySelector('[data-card-vcard]').href=URL.createObjectURL(new Blob([vcard],{type:'text/vcard'}));
  document.querySelector('[data-card-share]').addEventListener('click',async()=>{try{if(navigator.share)await navigator.share({title:'Seham Salem Bakheder',url:location.href});else await navigator.clipboard.writeText(location.href)}catch{}});
  setLang(lang);
})();

