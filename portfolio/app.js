const copy = {
 en: {
  work:'Work',about:'About',eyebrow:'Independent creative portfolio',headline:'Designing<br>visual <em>worlds.</em>',
  intro:'A collection of visual identities and interface explorations by Mohammad Monged.',explore:'Explore selected work',
  featured:'Featured identity',selected:'Selected work',identity:'Visual identity',ui:'Interface design',vector:'Vector art',
  arqDesc:'An original identity study built around a continuous orbital ribbon.',
  careemDesc:'An Arabic interface exploration for everyday mobility and food discovery.',
  view:'View project',aboutTitle:'A visual practice<br>with <em>purpose.</em>',
  aboutText:'I’m Mohammad Monged. This portfolio brings together explorations in visual identity and digital interface design, with an interest in expressive form and clear, usable layouts.',
  top:'Back to top ↑',case:'PROJECT DETAILS',
  arqBody:'ARQ Form Studio is an original concept for a spatial design practice. The identity uses a layered orbital ribbon, warm coral tones and a precise typographic system. The editable board includes the poster, wordmark, palette and type specimen.',
  careemBody:'A visual overview of the Careem redesign file supplied for this portfolio. The screens explore Arabic-first navigation, food discovery and grocery browsing.',
  board:'Download vector board',ai:'Download Illustrator file',poster:'Download poster'
 },
 ar: {
  work:'الأعمال',about:'نبذة',eyebrow:'ملف أعمال إبداعي مستقل',headline:'أصمّم<br>عوالم <em>بصرية.</em>',
  intro:'مجموعة من الهويات البصرية وتصاميم الواجهات لمحمد مونجد.',explore:'استكشف الأعمال المختارة',
  featured:'هوية مميزة',selected:'أعمال مختارة',identity:'هوية بصرية',ui:'تصميم واجهات',vector:'رسوم متجهة',
  arqDesc:'دراسة هوية بصرية أصلية تستند إلى شريط مداري متصل.',
  careemDesc:'تصور لواجهة عربية لخدمات التنقل واكتشاف الطعام.',
  view:'عرض المشروع',aboutTitle:'ممارسة بصرية<br><em>هادفة.</em>',
  aboutText:'أنا محمد مونجد. يجمع هذا الملف تجارب في الهوية البصرية وتصميم الواجهات الرقمية، مع اهتمام بالشكل التعبيري والتخطيط الواضح وسهولة الاستخدام.',
  top:'العودة للأعلى ↑',case:'تفاصيل المشروع',
  arqBody:'ARQ Form Studio مفهوم أصلي لاستوديو تصميم مكاني. تعتمد الهوية على شريط مداري متعدد الطبقات وألوان مرجانية ونظام طباعي دقيق. تشمل اللوحة القابلة للتعديل الملصق والشعار والألوان والخطوط.',
  careemBody:'نظرة بصرية على ملف إعادة تصميم كريم المستخدم في هذا البورتفوليو. تستكشف الشاشات التنقل باللغة العربية واكتشاف الطعام وتصفح البقالة.',
  board:'تنزيل اللوحة المتجهة',ai:'تنزيل ملف Illustrator',poster:'تنزيل الملصق'
 }
};
let lang='en', current=null;
const dialog=document.querySelector('#detail');
const content=document.querySelector('#detail-content');

function showProject(id){
 current=id;
 const c=copy[lang];
 if(id==='arq'){
  content.innerHTML='<img class="detail-image" src="assets/arq-identity-board.svg" alt="ARQ identity board"><h2>ARQ Form Studio</h2><p>'+c.arqBody+'</p><div class="downloads"><a href="assets/arq-identity-board.svg" download>'+c.board+' ↓</a><a href="assets/arq-poster.svg" download>'+c.poster+' ↓</a></div>';
 } else {
  content.innerHTML='<div class="detail-phones"><img src="assets/careem-4.png" alt="Careem food interface"><img src="assets/careem-5.png" alt="Careem grocery interface"></div><h2>Careem App Redesign</h2><p>'+c.careemBody+'</p>';
 }
 if(!dialog.open) dialog.showModal();
}
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>showProject(b.dataset.project)));
document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog) dialog.close()});
document.querySelector('#language').addEventListener('click',()=>{
 lang=lang==='en'?'ar':'en';
 document.documentElement.lang=lang;
 document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.querySelectorAll('[data-key]').forEach(el=>{if(copy[lang][el.dataset.key]) el.innerHTML=copy[lang][el.dataset.key]});
 document.querySelector('#language').textContent=lang==='en'?'عربي':'EN';
 document.querySelector('.brand-name small').textContent=lang==='en'?'Visual portfolio':'ملف أعمال بصري';
 document.querySelector('.count').textContent=lang==='en'?'02 PROJECTS':'٠٢ مشاريع';
 if(current && dialog.open) showProject(current);
});

