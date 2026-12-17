"use strict";
const $ = (s, root=document) => root.querySelector(s);
const root = document.documentElement;
const modal = $("#detail");
let lang = 0, filter = "all", expanded = false;
try { lang = +(localStorage.hkLang === "en"); } catch {}
const queryLang = new URLSearchParams(location.search).get("lang");
if (["ar","en"].includes(queryLang)) lang = +(queryLang === "en");
const tr = pair => pair[lang];
const t = (ar,en) => lang ? en : ar;
const link = 'target="_blank" rel="noopener noreferrer"';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const wa = (message="") => "https://wa.me/" + profile.phone.replace(/\D/g,"") + (message ? "?text="+encodeURIComponent(message) : "");
const icons = {
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M21 14A9.3 9.3 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z"/>',
  globe:'<circle cx="12" cy="12" r="9.4"/><ellipse cx="12" cy="12" rx="4.2" ry="9.4"/><path d="M2.6 12h18.8"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',
  minus:'<path d="M4 12h16"/>',
  cap:'<path d="m1.5 9 10.5-5 10.5 5L12 14 1.5 9Zm4 2v6q6.5 5 13 0v-6M22 10v7"/>',
  code:'<path d="m6.6 6.8-5.1 5.2 5.1 5.2m10.8-10.4 5.1 5.2-5.1 5.2M14.2 3.5l-4.4 17"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  clock:'<circle cx="12" cy="12" r="9.4"/><path d="M12 6.2V12l3.8 2.1"/>',
  video:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6.5 9 6.5 9-6.5"/>',
  tel:'<path d="M8.4 3.4A2 2 0 0 0 6.5 2H4.2a2 2 0 0 0-2 2.2C3 13.5 10.5 21 19.8 21.8a2 2 0 0 0 2.2-2v-2.3a2 2 0 0 0-1.4-1.9l-3.8-1.2a2 2 0 0 0-2 .5l-1.4 1.4a15 15 0 0 1-5.7-5.7l1.4-1.4a2 2 0 0 0 .5-2Z"/>',
  wa:'<path d="M3.8 17a9.7 9.7 0 1 1 3.6 3.5L2 22Z"/><path stroke="none" fill="currentColor" d="M7 8.4q.6-1.4 1.4-1.5h.9q.4 0 .7.7l1 2.3q.2.4-.2.9l-.8 1a8 8 0 0 0 3.8 3.1l1.1-1.4q.3-.4.8-.2l2.3 1.1q.5.2.3 1c-.3 1.9-2 2.6-3.7 2.2C11 16.8 5.2 11.8 7 8.4Z"/>',
  ig:'<rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.3"/><circle cx="12" cy="12" r="4.35"/><circle cx="17.5" cy="6.5" r=".55" fill="currentColor"/>',
  fb:'<path fill="currentColor" stroke="none" d="M22.5 12a10.5 10.5 0 1 0-12.1 10.38v-7.35H7.73V12h2.67V9.68c0-2.64 1.57-4.1 4-4.1 1.16 0 2.38.2 2.38.2v2.6h-1.34c-1.32 0-1.74.82-1.74 1.66V12h2.97l-.47 3.03h-2.5v7.35A10.51 10.51 0 0 0 22.5 12Z"/>',
  git:'<path fill="currentColor" stroke="none" d="M12 1.4A10.8 10.8 0 0 0 8.6 22.45c.54.1.74-.23.74-.52v-2c-3 .64-3.64-1.27-3.64-1.27-.49-1.24-1.2-1.57-1.2-1.57-.97-.67.08-.66.08-.66 1.08.08 1.65 1.12 1.65 1.12.97 1.65 2.53 1.17 3.15.9.09-.7.37-1.18.68-1.45-2.4-.27-4.94-1.2-4.94-5.35 0-1.18.42-2.15 1.11-2.91-.11-.28-.47-1.38.11-2.87 0 0 .91-.29 2.97 1.1a10.3 10.3 0 0 1 5.4 0c2.07-1.39 2.97-1.1 2.97-1.1.59 1.49.22 2.59.11 2.87.7.76 1.12 1.73 1.12 2.91 0 4.16-2.54 5.07-4.96 5.34.4.34.74 1 .74 2v2.94c0 .29.2.63.75.52A10.8 10.8 0 0 0 12 1.4Z"/>',
  users:'<circle cx="10" cy="7.5" r="3.8"/><path d="M2.7 20v-1.5c0-3 2.9-4.6 7.3-4.6s7.3 1.6 7.3 4.6V20m-.8-16.2a3.8 3.8 0 0 1 0 7.4m2.4 3.3c2.1.9 2.5 2.3 2.5 4V20"/>',
  building:'<path d="M2 21h20M5 21V4q0-1 1-1h8q1 0 1 1v17m0-13h4q1 0 1 1v12M8.5 7h.1m3 0h.1m-3.2 4h.1m3 0h.1m-3.2 4h.1m3 0h.1M10 21v-2"/>',
  screen:'<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M8 21h8m-4-3v3M2 7h20m-16-2h.1m2.4 0h.1M9 10l-2 2 2 2m6-4 2 2-2 2"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l5 5m-14-10.5h7M10.5 7v7"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
const ic = key => '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
const brand = () => '<a class="brand" href="#home"><img src="assets/mark.svg" width="48" height="38" alt="">'+tr(profile.name)+'</a>';
const social = () => [
  ["wa",t("واتساب","WhatsApp"),wa()],
  ["ig",t("إنستغرام","Instagram"),"https://www.instagram.com/"+profile.instagram+"/"],
  ["fb",profile.facebook?"Facebook":t("البحث عن "+profile.facebookName+" في فيسبوك","Find "+profile.facebookName+" on Facebook"),profile.facebook||"https://www.facebook.com/search/people/?q="+encodeURIComponent(profile.facebookName)],
  ["git","GitHub","https://github.com/"+profile.github],
  ["mail",t("البريد الإلكتروني","Email"),"mailto:"+profile.email]
].map(([icon,name,url])=>'<a href="'+esc(url)+'" '+link+' aria-label="'+esc(name)+'" title="'+esc(name)+'">'+ic(icon)+'</a>').join("");
const pdf = (file,label) => '<a class="pdf" download href="'+profile.files[file]+'">'+ic("download")+label+'</a>';
const categories = () => ({
  all:t("الكل","All"), course:t("الدورات","Courses"), workshop:t("الورش والندوات","Workshops"),
  team:t("التدريب المؤسسي","Organisations"), online:t("دورات مسجّلة","Recorded")
});
function render(){
  root.lang=t("ar","en");
  root.dir=t("rtl","ltr");
  document.title=tr(profile.name)+" | "+tr(profile.role);
  $('meta[name=description]').content=tr(profile.intro);
  let schema = $("#person");
  if(!schema) {
    schema=document.createElement("script");
    schema.type="application/ld+json";
    schema.id="person";
    document.head.append(schema);
  }
  schema.textContent=JSON.stringify({
    "@context":"https://schema.org","@type":"Person",
    name:tr(profile.name),alternateName:profile.name[1-lang],
    jobTitle:tr(profile.role),description:tr(profile.intro),
    image:new URL("assets/hossam.jpg",document.baseURI).href,
    telephone:profile.phone,email:profile.email,
    sameAs:["https://www.instagram.com/"+profile.instagram+"/","https://github.com/"+profile.github,profile.facebook].filter(Boolean),
    knowsLanguage:["ar","en"]
  });
  const nav = {home:t("الرئيسية","Home"),programs:t("البرامج التدريبية","Programs"),work:t("أعمالي التدريبية","Workshops"),projects:t("مشاريعي","Projects"),about:t("نبذة عني","About")};
  const labels=Object.entries(nav).map(([id,v])=>`<a href="#${id}">${v}</a>`).join("");
  const training=t("استكشف البرامج","Explore programs"),website=t("اطلب موقعًا","Request a website");
  const contact=t("تواصل معي","Get in touch");
  const recordedButton=profile.courseLink?tr(["شاهد الدورة","Watch course"]):t("اطلب رابط الدورة","Get the course link");
  const recordedUrl=profile.courseLink||wa(t("مرحبًا حسام، أودّ الحصول على رابط الدورة المجانية «"+tr(recorded.title)+"».","Hi Hossam, could you share the link to your free course “"+tr(recorded.title)+"”?"));
  $("#portfolio").innerHTML=`
  <a class="skip" href="#main">${t("انتقل للمحتوى","Skip to content")}</a>
  <header><div class="wrap bar">
    ${brand()}
    <nav id="nav">${labels}<a class="mobile-link" href="#contact">${contact}</a></nav>
    <div class="tools">
      <button class="plain language" id="lang" aria-label="${t("Switch to English","عرض بالعربية")}">${ic("globe")} ${t("EN","عربي")}</button>
      <button class="plain" id="theme"></button>
      <a class="button head-contact" href="#contact">${contact}${ic("wa")}</a>
      <button class="plain hamburger" aria-label="${t("القائمة","Menu")}" aria-controls="nav" aria-expanded="false">${ic("menu")}</button>
    </div>
  </div></header>
  <main id="main">
    <section id="home">
      <div class="wrap hero">
        <div class="intro">
          <div class="hello">${t("مرحبًا، أنا","Hello, I’m")} <span aria-hidden="true">👋</span></div>
          <h1>${tr(profile.name)}<i></i></h1>
          <p class="role">${tr(profile.role)}</p>
          <p class="lede">${tr(profile.intro)}</p>
          <div class="actions">
            <a class="button primary" href="#programs">${ic("cap")}${training}</a>
            <button class="button secondary" data-site>${ic("code")}${website}</button>
          </div>
          <div class="connections">
            <div class="social">${social()}</div>
            ${pdf("cv",t("السيرة الذاتية","Download CV"))}
          </div>
        </div>
        <div class="scene">
          <div class="halo"></div>
          <div class="cutout"><img src="assets/hossam.jpg" alt="${tr(profile.name)}" fetchpriority="high" width="571" height="571"></div>
        </div>
      </div>
      <div class="stats"><div class="wrap numbers">
        ${profile.stats.map(([icon,n,a,b])=>`<div class="stat">${ic(icon)}<div><strong>${n}</strong><span>${t(a,b)}</span></div></div>`).join("")}
      </div></div>
    </section>
    <section class="wrap part" id="programs">
      <div class="heading"><h2>${nav.programs}</h2>${pdf("guide",t("تحميل دليل البرامج","Program guide (Arabic)"))}</div>
      <div class="programs">
      ${programs.map((p,k)=>`<article class="card course">
        <div class="art ${p.art}"><img loading="lazy" src="assets/${p.art}.svg" alt=""><span>${ic("clock")}${tr(p.duration)}</span></div>
        <div class="info"><h3>${tr(p.title)}<span>${tr(p.track)}</span></h3><p>${tr(p.summary)}</p>
          <button class="line" data-program="${k}" aria-label="${t("تفاصيل","Details for")} ${tr(p.title)} ${tr(p.track)}">${t("تفاصيل البرنامج","Program details")}${ic("plus")}</button>
        </div></article>`).join("")}
      </div>
      <aside class="recorded"><div class="camera">${ic("video")}</div><div>
        <span class="accent">${tr(recorded.provider)}</span>
        <h3>${tr(recorded.title)}</h3><p>${tr(recorded.summary)}</p></div>
        <a class="button secondary" href="${recordedUrl}" ${link}>${ic(profile.courseLink?"video":"wa")}${recordedButton}</a>
      </aside>
    </section>
    <section class="stripe" id="work"><div class="wrap part">
      <div class="heading"><h2>${nav.work}</h2>${pdf("portfolio",t("تحميل ملف الأعمال","Training portfolio (Arabic)"))}</div>
      <div class="filters" role="group" aria-label="${t("نوع النشاط","Activity type")}">${Object.entries(categories()).map(([k,label])=>`<button data-filter="${k}">${label}</button>`).join("")}</div>
      <div id="gallery" aria-live="polite"></div>
      <div class="more"><button class="button secondary" id="more"></button></div>
    </div></section>
    <section class="wrap part" id="projects">
      <div class="heading"><h2>${t("مشاريعي التقنية","Selected projects")}</h2><button data-site class="pdf">${ic("code")}${website}</button></div>
      <div class="projects">${projects.map((p,k)=>`<article class="card project">
        <div class="showcase">${p.logo?`<img loading="lazy" src="${p.logo}" alt="">`:'<img loading="lazy" src="assets/vision.svg" alt="">'}</div>
        <div class="info"><h3>${tr(p.title)}</h3><p>${tr(p.description)}</p>
          <div class="tags">${p.skills.map(s=>`<bdi>${s}</bdi>`).join('')}</div>
          ${p.url?`<a class="line" dir="ltr" href="${p.url}" ${link}>${ic("globe")}${new URL(p.url).hostname}</a>`:`<a class="line" href="${wa(t("مرحبًا حسام، أودّ مناقشة مشروع في مجال الرؤية الحاسوبية.","Hi Hossam, I’d like to discuss a computer vision project."))}" ${link}>${ic("wa")}${t("ناقش مشروعًا مشابهًا","Discuss a similar project")}</a>`}
        </div>
      </article>`).join("")}</div>
    </section>
    <section class="stripe" id="about"><div class="wrap part bio">
      <div><h2>${nav.about}</h2><span class="place">${ic("pin")}${tr(profile.location)}</span>
      ${pdf("cv",t("تحميل السيرة الذاتية","Download CV"))}</div>
      <div>${profile.about.map(p=>`<p>${tr(p)}</p>`).join("")}</div>
    </div></section>
    <section class="wrap part contact" id="contact">
      <div><h2>${t("لنتحدّث عن فكرتك","Let’s talk about your idea")}</h2><p>${t("أخبرني بما يحتاجه فريقك من تدريب أو بما تريد إنجازه في موقعك.","Tell me what your team wants to learn or what your website needs to do.")}</p>
        <div class="actions"><a href="${wa()}" ${link} class="button primary">${ic("wa")}${t("راسلني على واتساب","Chat on WhatsApp")}</a>
        <button class="button secondary" data-site>${ic("code")}${website}</button></div></div>
      <div class="direct">
        <a href="tel:${profile.phone.replaceAll(' ','')}">${ic("tel")}<bdi dir="ltr">${profile.phone}</bdi></a>
        <a href="mailto:${profile.email}">${ic("mail")}${profile.email}</a>
        <a href="https://www.instagram.com/${profile.instagram}/" ${link}>${ic("ig")}<bdi dir="ltr">@${profile.instagram}</bdi></a>
        <a href="${profile.facebook||'https://www.facebook.com/search/people/?q='+encodeURIComponent(profile.facebookName)}" ${link}>${ic("fb")}${profile.facebook?profile.facebookName:t("بحث في فيسبوك","Facebook search")+" · "+profile.facebookName}</a>
      </div>
    </section>
  </main>
  <footer><div class="wrap foot">${brand()}<span>© ${new Date().getFullYear()} ${tr(profile.name)}</span><div class="social">${social()}</div></div></footer>`;
  syncTheme();
  gallery();
  highlight();
}

function gallery(){
  const visible=events.map((event,i)=>({event,i})).filter(x=>filter==="all"||x.event[1]===filter);
  document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.filter===filter));
  $("#gallery").innerHTML=visible.slice(0,expanded?undefined:6).map(({event:[file,key,org,title],i})=>`
    <button class="event" data-event="${i}"><span class="poster">
      <img alt="" loading="lazy" src="assets/posters/${file}"><span>${ic("zoom")}</span>
    </span><span class="eventText"><span class="accent">${tr(org)}</span><strong>${tr(title)}</strong></span></button>`).join("");
  $(".more").hidden=visible.length<=6;
  $("#more").setAttribute("aria-expanded",expanded);
  $("#more").innerHTML=expanded?ic("minus")+t("عرض أقل","Show less"):ic("plus")+t("عرض كل الأعمال","Show all work")+" ("+visible.length+")";
}

function syncTheme(){
  const dark=root.dataset.theme==="dark";
  $("#theme").innerHTML=ic(dark?"sun":"moon");
  $("#theme").title=dark?t("الوضع النهاري","Light mode"):t("الوضع الليلي","Dark mode");
  $("#theme").setAttribute("aria-label",$("#theme").title);
  $("meta[name=theme-color]").content=dark?"#090911":"#faf9ff";
}
function highlight(){
  let active="home";
  document.querySelectorAll("main>section").forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.29) active=s.id});
  if(scrollY+innerHeight>=root.scrollHeight-5)active="contact";
  document.querySelectorAll("nav a, .head-contact").forEach(a=>{
    if(a.hash==="#"+active) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  });
}
function openDetail(html,kind){
  modal.className=kind;
  modal.innerHTML=`<button class="plain dismiss" aria-label="${t("إغلاق","Close")}">${ic("close")}</button>${html}`;
  if(!modal.open) modal.showModal();
  else $(".dismiss",modal).focus({preventScroll:true});
  modal.scrollTop=0;
}
function showProgram(k){
  const p=programs[k], name=tr(p.title)+" · "+tr(p.track);
  openDetail(`<span class="accent">${tr(p.duration)} · ${tr(p.schedule)}</span>
  <h2 id="detail-title">${name}</h2><h3>${t("ماذا ستتعلّم؟","What you’ll learn")}</h3>
  <ul>${p.topics.map(topic=>`<li>${ic("check")}<span>${tr(topic)}</span></li>`).join("")}</ul>
  <h3>${t("المشروع الختامي","Final project")}</h3><p>${tr(p.outcome)}</p>
  <a class="button primary" href="${wa(t("مرحبًا حسام، أودّ الاستفسار عن مواعيد وتكلفة برنامج «"+name+"».","Hi Hossam, could you share the dates and fees for "+name+"?"))}" ${link}>${ic("wa")}${t("استفسر عن البرنامج","Ask about this program")}</a>`,"program-detail");
}
function showEvent(i){
  const [file,key,org,title,desc]=events[i];
  const group=events.map((e,k)=>k).filter(k=>filter==="all"||events[k][1]===filter);
  const pos=group.indexOf(i);
  openDetail(`<div class="full-poster"><img src="assets/posters/${file}" alt="${tr(title)}"></div>
    <div class="caption"><span class="accent">${tr(org)}</span><h2 id="detail-title">${tr(title)}</h2><p>${tr(desc)}</p>
    <a class="pdf" href="${wa(key==="online"?t("مرحبًا حسام، أودّ رابط الدورة المسجّلة «"+tr(title)+"».","Hi Hossam, could you share the link to “"+tr(title)+"”?"):t("مرحبًا حسام، نرغب في تنظيم تدريب مشابه لـ «"+tr(title)+"».","Hi Hossam, we’d like training similar to “"+tr(title)+"”."))}" ${link}>${ic("wa")}${key==="online"?t("اطلب رابط الدورة","Get the course link"):t("اطلب تدريبًا مشابهًا","Request similar training")}</a>
    ${group.length>1?`<div class="pager"><button data-event="${group[(pos+group.length-1)%group.length]}">${t("السابق","Previous")}</button><bdi>${pos+1} / ${group.length}</bdi><button data-event="${group[(pos+1)%group.length]}">${t("التالي","Next")}</button></div>`:""}</div>`,"event-detail");

}
function requestSite(){
  const types=[t("موقع تعريفي","Business website"),t("متجر إلكتروني","Online store"),t("منصّة تعليمية","Learning platform"),t("تطبيق ويب مخصّص","Custom web app"),t("أخرى","Other")];
  openDetail(`<h2 id="detail-title">${t("اطلب موقعًا","Request a website")}</h2>
    <p>${t("اختر نوع الموقع واكتب فكرتك. ستفتح الرسالة في واتساب لتراجعها قبل إرسالها.","Choose a site type and describe your idea. You can review the message in WhatsApp before sending.")}</p>
    <form><label>${t("نوع الموقع","Website type")}<span class="select"><select name="kind">${types.map(type=>`<option>${type}</option>`).join("")}</select></span></label>
    <label>${t("الاسم أو الجهة (اختياري)","Name or organisation (optional)")}<input name="client" maxlength="80" autocomplete="name"></label>
    <label>${t("فكرة المشروع","Project brief")}<textarea name="brief" required maxlength="900" rows="4" placeholder="${t("ما الذي تريد أن يفعله زوّار موقعك؟","What should visitors be able to do?")}"></textarea></label>
    <button class="button primary" type="submit">${ic("wa")}${t("متابعة إلى واتساب","Continue to WhatsApp")}</button></form>`,"site-detail");
  $("form",modal).onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const name=data.get("client").trim(), text=data.get("brief").trim();
    if(!text){$("textarea",modal).value="";$("textarea",modal).reportValidity();return}
    const message=[t("مرحبًا حسام، أرغب في طلب موقع.","Hi Hossam, I’d like to request a website."),name,data.get("kind"),text].filter(Boolean).join("\n");
    window.open(wa(message),"_blank","noopener,noreferrer");
  };
}

function menu(open){
  $(".hamburger").setAttribute("aria-expanded",open);
  $(".hamburger").innerHTML=ic(open?"close":"menu");
  $("nav").classList.toggle("open",open);
}
document.addEventListener("click",e=>{
  const a=e.target.closest("button,a");
  if(a?.matches(".hamburger")) {menu(!$("nav").classList.contains("open"));return;}
  if($("nav").classList.contains("open")) menu(false);
  if(e.target===modal){
    const b=modal.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) modal.close();
  }
  if(!a)return;
  if(a.id==="theme"){
    root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";
    try{localStorage.hkTheme=root.dataset.theme}catch{}
    syncTheme();
  } else if(a.id==="lang"){
    const section=Array.from(document.querySelectorAll("main>section")).reverse().find(s=>s.getBoundingClientRect().top<=innerHeight*.3);
    const offset=section?section.getBoundingClientRect().top:0;
    lang=1-lang;
    try{localStorage.hkLang=t("ar","en")}catch{}
    const url=new URL(location.href);
    if(url.searchParams.has("lang")){
      url.searchParams.set("lang",t("ar","en"));
      history.replaceState(null,"",url);
    }
    render();
    if(section)scrollBy({top:$("#"+section.id).getBoundingClientRect().top-offset,behavior:"instant"});
    $("#lang").focus({preventScroll:true});
  } else if(a.hasAttribute("data-site"))requestSite();
  else if(a.matches(".dismiss"))modal.close();
  else if(a.dataset.program!==undefined)showProgram(+a.dataset.program);
  else if(a.dataset.event!==undefined)showEvent(+a.dataset.event);
  else if(a.dataset.filter){filter=a.dataset.filter;expanded=false;gallery()}
  else if(a.id==="more"){
    expanded=!expanded;gallery();
    if(!expanded)$("#work").scrollIntoView();
    else $("#gallery").children[6]?.focus({preventScroll:true});
  }
});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&$("nav").classList.contains("open")){menu(false);$(".hamburger").focus()}
  if(!modal.open||!modal.matches(".event-detail"))return;
  const keys=t(["ArrowRight","ArrowLeft"],["ArrowLeft","ArrowRight"]);
  const k=keys.indexOf(e.key);
  if(k>=0)$(".pager",modal)?.querySelectorAll("button")[k].click();
});
render();
addEventListener("scroll",highlight,{passive:true});
addEventListener("resize",highlight);
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:"instant"});

