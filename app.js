// Dhaka Tex Trade International

/* ===== SETTINGS: edit these four lines ===== */
const CONFIG = {
  formEndpoint: "https://formspree.io/f/moewpabn", // nawvo.github.io-er form
  whatsapp: "8801407777213",
  email: "nawvo@yathiqshop.com",   // used for the "Send by email app" fallback button
  phone: "+8801407777213"   // contact details are written directly in the HTML
};
/* =========================================== */

const products = [
  {name:"Elastic Thread",file:"img/Elastic Thread.webp",cat:"drawstrings"},
  {name:"Flat Drawstring a",file:"img/Flat Drawstring a.webp",cat:"drawstrings"},
  {name:"Flat Drawstring b",file:"img/Flat Drawstring b.webp",cat:"drawstrings"},
  {name:"Round Drawstring a",file:"img/Round Drawstring a.webp",cat:"drawstrings"},
  {name:"Round Drawstring b",file:"img/Round Drawstring b.webp",cat:"drawstrings"},
  {name:"Round Drawstring c",file:"img/Round Drawstring c.webp",cat:"drawstrings"},
  {name:"Round Drawstring d",file:"img/Round Drawstring d.webp",cat:"drawstrings"},
  {name:"Round Drawstring e",file:"img/Round Drawstring e.webp",cat:"drawstrings"},
  {name:"Round Drawstring f",file:"img/Round Drawstring f.webp",cat:"drawstrings"},
  {name:"Round Drawstring g",file:"img/Round Drawstring g.webp",cat:"drawstrings"},
  {name:"Round Drawstring h",file:"img/Round Drawstring h.webp",cat:"drawstrings"},
  {name:"Twill Tape a",file:"img/Twill Tape a.webp",cat:"tapes"},
  {name:"Twill Tape b",file:"img/Twill Tape b.webp",cat:"tapes"},
  {name:"Belt",file:"img/Belt.webp",cat:"tapes"},
  {name:"Belt (ready)",file:"img/Belt (ready).webp",cat:"tapes"},
  {name:"Lace",file:"img/Lace.webp",cat:"tapes"},
  {name:"Hang Tag a",file:"img/Hang Tag a.webp",cat:"labels"},
  {name:"Hang tag b",file:"img/Hang tag b.webp",cat:"labels"},
  {name:"Main Label",file:"img/Main Label.webp",cat:"labels"},
  {name:"Care Label",file:"img/Care Label.webp",cat:"labels"},
  {name:"Backboard",file:"img/Backboard.webp",cat:"labels"},
  {name:"Neck board",file:"img/Neck board.webp",cat:"labels"},
  {name:"Silica Gel",file:"img/Silica Gel.webp",cat:"packaging"},
  {name:"Packaging Gum Tape",file:"img/Packaging Gum Tape.webp",cat:"packaging"},
  {name:"Aluminium Foil Tape",file:"img/Aluminium Foil Tape.webp",cat:"packaging"},
  {name:"Masking Tape",file:"img/Masking Tape.webp",cat:"packaging"},
  {name:"Rexin Duct Tape",file:"img/Rexin Duch Tape.webp",cat:"packaging"}
];
const catNamesBn={drawstrings:"ড্রস্ট্রিং ও ইলাস্টিক",tapes:"টেপ, বেল্ট ও লেস",labels:"লেবেল, ট্যাগ ও বোর্ড",packaging:"প্যাকেজিং"};
let lang="en";
try{lang=localStorage.getItem("dtti-lang")==="bn"?"bn":"en"}catch(e){}
const L=(en,bn)=>lang==="bn"?bn:en;
const catNames={drawstrings:"Drawstrings & elastic",tapes:"Tapes, belts & lace",labels:"Labels, tags & boards",packaging:"Packaging"};

const $=id=>document.getElementById(id);
const grid=$("grid"),search=$("search"),countEl=$("count");
let activeCat="all";
let cart=[];
try{cart=JSON.parse(localStorage.getItem("dtti_cart")||"[]").filter(n=>products.some(p=>p.name===n))}catch(e){cart=[]}
const saveCart=()=>{try{localStorage.setItem("dtti_cart",JSON.stringify(cart))}catch(e){}};

const fallback="data:image/svg+xml;charset=UTF-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="100%" height="100%" fill="#e8e4da"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="16" fill="#6b6a64">Image unavailable</text></svg>');

function img(p,cls){
  const i=document.createElement("img");
  i.src=encodeURI(p.file);i.alt=p.name;i.loading="lazy";i.decoding="async";
  i.addEventListener("error",()=>{i.src=fallback},{once:true});
  return i;
}

function renderProducts(){
  const q=search.value.trim().toLowerCase();
  const list=products.filter(p=>p.name.toLowerCase().includes(q)&&(activeCat==="all"||p.cat===activeCat));
  grid.innerHTML="";
  countEl.textContent=L(`Showing ${list.length} of ${products.length} products`,`${products.length}টির মধ্যে ${list.length}টি পণ্য`);
  if(!list.length){
    const e=document.createElement("p");e.className="empty";
    e.textContent=L("No products match. Clear the search or choose another category.","কোনো পণ্য মেলেনি। সার্চ মুছুন বা অন্য বিভাগ বেছে নিন।");
    grid.appendChild(e);return;
  }
  list.forEach(p=>{
    const card=document.createElement("article");card.className="p";
    const pic=document.createElement("div");pic.className="pic";pic.appendChild(img(p));
    const meta=document.createElement("div");meta.className="meta";
    const h=document.createElement("h3");h.textContent=p.name;
    const s=document.createElement("small");s.textContent=L(catNames[p.cat],catNamesBn[p.cat]);
    meta.append(h,s);
    const b=document.createElement("button");b.className="add";b.type="button";
    const on=cart.includes(p.name);
    b.setAttribute("aria-pressed",on);
    b.textContent=on?L("Added ✓","যোগ হয়েছে ✓"):L("Add to inquiry","ইনকোয়ারিতে যোগ করুন");
    b.addEventListener("click",()=>toggle(p.name));
    card.append(pic,meta,b);grid.appendChild(card);
  });
}

function toggle(name){
  cart=cart.includes(name)?cart.filter(n=>n!==name):[...cart,name];
  saveCart();renderProducts();renderCart();
}

function renderCart(){
  $("cartCount").textContent=cart.length;
  // drawer
  const dl=$("drawerList");dl.innerHTML="";
  if(!cart.length){
    const n=document.createElement("li");n.className="none";n.textContent=L("No products added yet. Browse the catalog and tap “Add to inquiry”.","এখনও কোনো পণ্য যোগ হয়নি।");dl.appendChild(n);
  }
  cart.forEach(name=>{
    const p=products.find(x=>x.name===name);
    const li=document.createElement("li");
    const im=img(p);const sp=document.createElement("span");sp.textContent=name;
    const rm=document.createElement("button");rm.type="button";rm.textContent=L("Remove","বাদ দিন");
    rm.addEventListener("click",()=>toggle(name));
    li.append(im,sp,rm);dl.appendChild(li);
  });
  // form box
  const il=$("itemsList");il.innerHTML="";
  $("itemsBox").style.display="block";
  if(!cart.length){
    const li=document.createElement("li");li.style.color="var(--muted)";li.textContent=L("None yet. Add products from the catalog, or just describe your needs below.","এখনও নেই। ক্যাটালগ থেকে যোগ করুন, বা নিচে প্রয়োজন লিখুন।");il.appendChild(li);
  }
  cart.forEach(name=>{
    const li=document.createElement("li");
    const sp=document.createElement("span");sp.textContent=name;
    const rm=document.createElement("button");rm.type="button";rm.textContent=L("Remove","বাদ দিন");
    rm.addEventListener("click",()=>toggle(name));
    li.append(sp,rm);il.appendChild(li);
  });
}

/* filters */
$("tabs").addEventListener("click",e=>{
  const t=e.target.closest(".tab");if(!t)return;setCat(t.dataset.cat);
});
function setCat(c){
  activeCat=c;
  document.querySelectorAll(".tab").forEach(t=>t.setAttribute("aria-pressed",t.dataset.cat===c));
  renderProducts();
}
document.querySelectorAll(".go").forEach(b=>b.addEventListener("click",()=>{
  setCat(b.dataset.filter);
  $("products").scrollIntoView({behavior:"smooth"});
}));
search.addEventListener("input",renderProducts);

/* drawer */
const openDrawer=()=>{document.body.classList.add("drawer-open");$("drawer").setAttribute("aria-hidden","false");$("closeCart").focus()};
const closeDrawer=()=>{document.body.classList.remove("drawer-open");$("drawer").setAttribute("aria-hidden","true")};
$("openCart").addEventListener("click",openDrawer);
$("closeCart").addEventListener("click",closeDrawer);
$("scrim").addEventListener("click",closeDrawer);
$("toForm").addEventListener("click",closeDrawer);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDrawer()});

/* contact extras */
(function(){
  const alt=$("altSend");
  if(CONFIG.whatsapp){const a=document.createElement("a");a.href="#";a.id="altWa";a.textContent="Send on WhatsApp";a.addEventListener("click",e=>{e.preventDefault();window.open("https://wa.me/"+CONFIG.whatsapp+"?text="+encodeURIComponent(buildText()),"_blank","noopener")});alt.appendChild(a)}
  if(CONFIG.email){const a=document.createElement("a");a.href="#";a.id="altMail";a.textContent="Send by email app";a.addEventListener("click",e=>{e.preventDefault();location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Inquiry from DTTI website")+"&body="+encodeURIComponent(buildText())});alt.appendChild(a)}
})();

/* inquiry form */
const form=$("form"),statusEl=$("status"),sendBtn=$("send");
function buildText(){
  const v=n=>form.elements[n].value.trim();
  return [
    "New inquiry from DTTI website",
    "Name: "+v("name"),
    "Company: "+(v("company")||"-"),
    "Phone: "+v("phone"),
    "Email: "+(v("email")||"-"),
    "Products: "+(cart.length?cart.join(", "):"-"),
    "Details: "+(v("message")||"-")
  ].join("\n");
}
function setStatus(msg,cls){statusEl.textContent=msg;statusEl.className="status "+(cls||"")}

form.addEventListener("submit",async e=>{
  e.preventDefault();
  if(form.elements.botcheck.value)return;
  const name=form.elements.name.value.trim(),phone=form.elements.phone.value.trim(),email=form.elements.email.value.trim();
  if(!name||!phone){setStatus(L("Enter your name and phone number so we can reply.","উত্তর দেওয়ার জন্য নাম ও ফোন নম্বর লিখুন।"),"err");return}
  if(email&&!/^\S+@\S+\.\S+$/.test(email)){setStatus(L("Check the email address. It looks incomplete.","ইমেইল ঠিকানাটি অসম্পূর্ণ মনে হচ্ছে।"),"err");return}
  if(!CONFIG.formEndpoint){
    setStatus(L("Not sent yet. Please use the WhatsApp or email button.","এখনও পাঠানো হয়নি। WhatsApp বা ইমেইল বাটন ব্যবহার করুন।"),"err");return;
  }
  sendBtn.disabled=true;setStatus(L("Sending…","পাঠানো হচ্ছে…"));
  try{
    const data={_subject:"New inquiry from DTTI website",name,company:form.elements.company.value.trim(),phone,products:cart.join(", ")||"-",message:form.elements.message.value.trim()||"-"};
    if(email)data.email=email;
    const res=await fetch(CONFIG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data),signal:AbortSignal.timeout(15000)});
    if(res.ok){
      setStatus(L("Inquiry sent. We will contact you soon.","ইনকোয়ারি পাঠানো হয়েছে। আমরা শিগগিরই যোগাযোগ করব।"),"ok");
      form.reset();cart=[];saveCart();renderCart();renderProducts();
    }else{setStatus(L("Could not send the inquiry. Try again, or use the WhatsApp or email button.","পাঠানো যায়নি। আবার চেষ্টা করুন, অথবা WhatsApp বা ইমেইল বাটন ব্যবহার করুন।"),"err")}
  }catch(err){
    setStatus(L("No connection. Check your internet and try again.","সংযোগ নেই। ইন্টারনেট দেখে আবার চেষ্টা করুন।"),"err");
  }finally{sendBtn.disabled=false}
});



/* ===== Hero rotation, language ===== */
const ROLES=[{"t": ["Drawstrings & elastic", "ড্রস্ট্রিং ও ইলাস্টিক"], "s": ["Drawstrings in flat and round styles, and elastic thread.", "ফ্ল্যাট ও রাউন্ড ড্রস্ট্রিং এবং ইলাস্টিক থ্রেড।"], "imgs": [["Round Drawstring a", "img/Round Drawstring a.webp"], ["Round Drawstring d", "img/Round Drawstring d.webp"], ["Flat Drawstring b", "img/Flat Drawstring b.webp"], ["Elastic Thread", "img/Elastic Thread.webp"]]}, {"t": ["Tapes, belts & lace", "টেপ, বেল্ট ও লেস"], "s": ["Twill tape, belts, ready belts and lace.", "টুইল টেপ, বেল্ট, রেডি বেল্ট ও লেস।"], "imgs": [["Twill Tape a", "img/Twill Tape a.webp"], ["Belt (ready)", "img/Belt (ready).webp"], ["Lace", "img/Lace.webp"], ["Twill Tape b", "img/Twill Tape b.webp"]]}, {"t": ["Labels, tags & boards", "লেবেল, ট্যাগ ও বোর্ড"], "s": ["Main and care labels, hang tags, backboards and neck boards.", "মেইন ও কেয়ার লেবেল, হ্যাং ট্যাগ, ব্যাকবোর্ড ও নেক বোর্ড।"], "imgs": [["Hang Tag a", "img/Hang Tag a.webp"], ["Main Label", "img/Main Label.webp"], ["Neck board", "img/Neck board.webp"], ["Care Label", "img/Care Label.webp"]]}, {"t": ["Packaging", "প্যাকেজিং"], "s": ["Silica gel, gum tape, foil tape, masking and duct tape.", "সিলিকা জেল, গাম টেপ, ফয়েল টেপ, মাস্কিং ও ডাক্ট টেপ।"], "imgs": [["Silica Gel", "img/Silica Gel.webp"], ["Packaging Gum Tape", "img/Packaging Gum Tape.webp"], ["Aluminium Foil Tape", "img/Aluminium Foil Tape.webp"], ["Masking Tape", "img/Masking Tape.webp"]]}];
let role=0,turn=0,playing=true,timer=null;
const poster=$("rolePortrait"),bar=$("roleProgressBar");
const n=()=>lang==="bn"?1:0;
function render(){
  const r=ROLES[role],pic=r.imgs[turn%r.imgs.length];
  $("roleTitle").textContent=$("portraitRoleLabel").textContent=r.t[n()];
  $("roleSubtitle").textContent=r.s[n()];
  $("portraitTagline").textContent=poster.alt=pic[0];
  const src=encodeURI(pic[1]);if(poster.getAttribute("src")!==src)poster.src=src;
  $("toggleAutoplayBtn").textContent=playing?L("Pause","বিরতি"):L("Resume","চালু করুন");
  $("rolePills").replaceChildren(...ROLES.map((x,i)=>{
    const b=document.createElement("button");b.type="button";b.setAttribute("role","tab");b.setAttribute("aria-selected",String(i===role));
    b.className="text-xs font-semibold";b.textContent=x.t[n()];b.onclick=()=>{show(i);start()};return b;
  }));
}
function show(i){
  if(i>=ROLES.length){i=0;turn++}
  role=i;
  [poster,$("roleHeadlineWrap"),bar].forEach(el=>{const c=el===bar?"cycle-bar":"role-animate";el.classList.remove(c);void el.offsetWidth;el.classList.add(c)});
  render();
}
function start(){clearInterval(timer);bar.style.animationPlayState=playing?"running":"paused";if(playing)timer=setInterval(()=>show(role+1),4000)}
$("toggleAutoplayBtn").onclick=()=>{playing=!playing;render();start()};
function setLang(l){
  lang=l;document.documentElement.lang=document.documentElement.dataset.lang=l;
  try{localStorage.setItem("dtti-lang",l)}catch(e){}
  for(const [id,on] of [["langEnBtn",l==="en"],["langBnBtn",l==="bn"]])$(id).className="rounded-[9px] px-2.5 py-1.5 "+(on?"bg-sky-400 text-slate-950":"text-slate-300");
  search.placeholder=L("Search products","পণ্য খুঁজুন");
  $("message").placeholder=L("Example: Round drawstring, 6 mm, white, 20,000 pcs","যেমন: রাউন্ড ড্রস্ট্রিং, ৬ মিমি, সাদা, ২০,০০০ পিস");
  if($("altWa"))$("altWa").textContent=L("Send on WhatsApp","WhatsApp-এ পাঠান");
  if($("altMail"))$("altMail").textContent=L("Send by email app","ইমেইল অ্যাপে পাঠান");
  setStatus("");render();renderProducts();renderCart();
}
$("langEnBtn").onclick=()=>setLang("en");
$("langBnBtn").onclick=()=>setLang("bn");
setLang(lang);start();
document.getElementById('year').textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', year: 'numeric' }).format(new Date());

// Right-click, copy, drag guard
['contextmenu', 'copy', 'cut', 'dragstart'].forEach((evt) => {
  document.addEventListener(evt, (e) => {
    if (!e.target.closest || !e.target.closest('input, textarea')) e.preventDefault();
  });
});

// Mobile 3 dot menu
const siteHeader = document.querySelector('header');
const menuBtn = document.getElementById('menuBtn');
function setMenu(open) {
  siteHeader.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!siteHeader.classList.contains('menu-open')));
siteHeader.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => { if (!siteHeader.contains(e.target)) setMenu(false); });

// Tarikh o digital ghori (Dhaka somoy)
const DAY_MS = 86400000;
const bnNum = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

// Bangladesh-er Bangla ponjika: 1 Boishakh = 14 April
function banglaDate(y, m, d) {
  const today = Date.UTC(y, m - 1, d);
  const startYear = today >= Date.UTC(y, 3, 14) ? y : y - 1;
  const leap = new Date(Date.UTC(startYear + 1, 1, 29)).getUTCMonth() === 1;
  const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
  const names = ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'];
  let day = Math.round((today - Date.UTC(startYear, 3, 14)) / DAY_MS);
  let month = 0;
  while (day >= lengths[month]) day -= lengths[month++];
  return `${bnNum(day + 1)} ${names[month]} ${bnNum(startYear - 593)} বঙ্গাব্দ`;
}

function hijriDate(date, zone) {
  const names = ['মহররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল', 'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ'];
  const parts = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { timeZone: zone, day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(date);
  const get = (type) => parseInt(parts.find((p) => p.type === type).value, 10);
  return `${bnNum(get('day'))} ${names[get('month') - 1]} ${bnNum(get('year'))} হিজরি`;
}

function updateDateTime() {
  const zone = 'Asia/Dhaka';
  const now = new Date();
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(now).split('-').map(Number);
  const set = (id, text) => {
    const el = document.getElementById(id);
    if (el.textContent !== text) el.textContent = text;
  };
  set('dateBn', banglaDate(y, m, d));
  set('dateEn', new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(now));
  // Bangladesh-e chand dekha sadharonoto Saudi-r ek din pore
  set('dateAr', hijriDate(new Date(now.getTime() - DAY_MS), zone));
  set('liveClock', new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(now));
}
updateDateTime();
setInterval(updateDateTime, 1000);

