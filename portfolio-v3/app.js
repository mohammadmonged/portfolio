const strings = {
  ar: {
    designerName:'محمد منجد', copyright:'© محمد منجد',
    pilotDesc:'تصميم إعلان لبرامج تدريب الطيارين.', coffeeDesc:'تصميم إعلان بصري للقهوة العربية.',
    brandSub:'ملف أعمال بصري', navWork:'الأعمال', navAbout:'نبذة',
    eyebrow:'تصميم واجهات وموشن جرافيك', headline:'أفكار تتحول<br><em>إلى تجربة.</em>',
    intro:'ملف أعمال يجمع تصاميم الواجهات الرقمية وتجارب الحركة، من الفكرة إلى العرض البصري.',
    explore:'استكشف الأعمال', selected:'الأعمال المختارة',
    careemDesc:'إعادة تصميم واجهات كريم لخدمات الطعام والبقالة باللغة العربية.',
    shifaaTitle:'شفاء', shifaaPreview:'نموذج تفاعلي ↗', shifaaDesc:'تصميم واجهات شفاء الصحية مع نموذج تفاعلي في Figma.',
    pending:'بانتظار ملف المشروع', mmoDesc:'فيديو موشن جرافيك من مشروع After Effects.',
    view:'عرض المشروع ↗', watch:'تشغيل الفيديو ▶', aboutTitle:'عن المصمم',
    aboutText:'أنا محمد منجد، مهتم بتصميم الواجهات والموشن جرافيك. يجمع هذا الملف أعمالي في Figma وAfter Effects.',
    top:'العودة للأعلى ↑', count:'٠٥ مشاريع', careemTitle:'إعادة تصميم تطبيق كريم',
    careemBody:'دراسة لتجربة الاستخدام في خدمات الطعام والبقالة، بواجهات عربية تراعي وضوح التنقل والعروض.',
    figma:'فتح نموذج Figma التفاعلي ↗', mmoBody:'عرض الفيديو النهائي لمشروع MMO المنفذ باستخدام After Effects.',
    videoFallback:'متصفحك لا يدعم تشغيل الفيديو. يمكنك فتح ملف الفيديو مباشرة.', videoLink:'فتح ملف الفيديو ↗'
  },
  en: {
    designerName:'Mohammad Monged', copyright:'© Mohammad Monged',
    pilotDesc:'A promotional design for pilot training programs.', coffeeDesc:'A visual advertisement for Arabic coffee.',
    brandSub:'Visual portfolio', navWork:'Work', navAbout:'About',
    eyebrow:'Interface design & motion graphics', headline:'Ideas made<br><em>visible.</em>',
    intro:'A portfolio of digital interfaces and motion studies, from the initial idea to the visual presentation.',
    explore:'Explore the work', selected:'Selected work',
    careemDesc:'An Arabic-first redesign of Careem’s food and grocery interfaces.',
    shifaaTitle:'Shifaa', shifaaPreview:'Interactive prototype ↗', shifaaDesc:'A healthcare interface design with an interactive Figma prototype.',
    pending:'Project preview pending', mmoDesc:'A motion graphics video made in After Effects.',
    view:'View project ↗', watch:'Play video ▶', aboutTitle:'About the designer',
    aboutText:'I’m Mohammad Monged, interested in interface design and motion graphics. This portfolio brings together my work in Figma and After Effects.',
    top:'Back to top ↑', count:'05 PROJECTS', careemTitle:'Careem App Redesign',
    careemBody:'An interface study for food and grocery services, with Arabic screens focused on clear navigation and offers.',
    figma:'Open interactive Figma prototype ↗', mmoBody:'The final video for the MMO motion project, made in After Effects.',
    videoFallback:'Your browser cannot play this video. Open the video file directly.', videoLink:'Open video file ↗'
  }
};
const figmaUrl='https://www.figma.com/proto/vX8xwkciRFxlgf91JL3mws/Careem-App-Redesign-%E2%80%94-Figma-Project--2-?node-id=39-1419&page-id=39%3A4&starting-point-node-id=39%3A7&t=XW7E7yJziX1VCWB4-1';
let language='ar';
const dialog=document.querySelector('#project-dialog');
const content=document.querySelector('#dialog-content');
function showProject(project) {
  const s=strings[language];
  if(project==='shifaa') {
    content.innerHTML='<h2 id="dialog-title">'+s.shifaaTitle+'</h2><p>'+s.shifaaDesc+'</p>'+
      '<iframe class="figma-preview" title="Shifaa Figma prototype" src="https://embed.figma.com/proto/OouvH2AYSxdZfE1hlzZlrj/%D8%B4%D9%81%D8%A7%D8%A1?node-id=3-112&amp;page-id=3%3A94&amp;starting-point-node-id=3%3A112&amp;embed-host=share" allowfullscreen></iframe>'+
      '<div class="actions"><a target="_blank" rel="noopener noreferrer" href="https://www.figma.com/proto/OouvH2AYSxdZfE1hlzZlrj/%D8%B4%D9%81%D8%A7%D8%A1?node-id=3-112&amp;page-id=3%3A94&amp;starting-point-node-id=3%3A112">'+s.figma+'</a></div>';
  } else if(project==='pilot' || project==='coffee') {
    const pilot=project==='pilot', asset=pilot?'طياريان.png':'coffee.png';
    content.innerHTML='<img class="project-art" src="assets/'+asset+'" alt=""><h2 id="dialog-title">'+(pilot?(language==='ar'?'طياريان':'Tayarian'):(language==='ar'?'بن العميد':'Al Ameed Coffee'))+'</h2><p>'+s[project+'Desc']+'</p>';
  } else if(project==='careem') {
    content.innerHTML='<div class="screens"><img src="assets/careem-4.png" alt="Careem food"><img src="assets/careem-5.png" alt="Careem groceries"></div>'+
      '<h2 id="dialog-title">'+s.careemTitle+'</h2><p>'+s.careemBody+'</p>'+
      '<div class="actions"><a target="_blank" rel="noopener noreferrer" href="'+figmaUrl+'">'+s.figma+'</a></div>';
  } else if(project==='mmo') {
    content.innerHTML='<h2 id="dialog-title">MMO</h2><video controls playsinline preload="metadata"><source src="assets/mmo.mp4" type="video/mp4">'+s.videoFallback+'</video>'+
      '<p>'+s.mmoBody+'</p><div class="actions"><a href="assets/mmo.mp4" target="_blank" rel="noopener">'+s.videoLink+'</a></div>';
  } else return;
  dialog.showModal();
  if(project==='mmo') {
    const play=content.querySelector('video').play();
    if(play) play.catch(()=>{});
  }
}
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>showProject(button.dataset.project)));
document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog) dialog.close()});
dialog.addEventListener('close',()=>{
  const video=content.querySelector('video');
  if(video) video.pause();
  content.replaceChildren();
});
document.querySelector('#language').addEventListener('click',()=>{
  language=language==='ar'?'en':'ar';
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const value=strings[language][el.dataset.i18n];
    if(value!==undefined) el.innerHTML=value;
  });
  document.querySelector('.count').textContent=strings[language].count;
  document.querySelector('#language').textContent=language==='ar'?'EN':'عربي';
});
