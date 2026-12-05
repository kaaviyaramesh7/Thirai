const galleries={dianasri:["images/dianasri-01.jpg","images/dianasri-02.jpg","images/dianasri-03.jpg","images/dianasri-04.jpg","images/dianasri-05.jpg"],wedding:["images/ashwin-bhuvaneswari-wedding-01.jpg","images/ashwin-bhuvaneswari-wedding-02.jpg","images/ashwin-bhuvaneswari-wedding-03.jpg"],irulan:["images/irulan-01.jpg","images/irulan-02.jpg","images/irulan-03.jpg"]};
const box=document.getElementById("lightbox"),pic=box.querySelector(".lightbox-image"),count=box.querySelector(".count");let active=[],idx=0;
function show(n){idx=(n+active.length)%active.length;pic.src=active[idx];count.textContent=`${String(idx+1).padStart(2,"0")} / ${String(active.length).padStart(2,"0")}`}
function openGallery(name,n){active=galleries[name]||[];if(!active.length)return;show(n);box.classList.add("open");box.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function close(){box.classList.remove("open");box.setAttribute("aria-hidden","true");pic.src="";document.body.style.overflow=""}
document.querySelectorAll("[data-gallery]").forEach(b=>b.addEventListener("click",()=>openGallery(b.dataset.gallery,+b.dataset.index)));
box.querySelector(".close").addEventListener("click",close);box.querySelector(".prev").addEventListener("click",()=>show(idx-1));box.querySelector(".next").addEventListener("click",()=>show(idx+1));box.addEventListener("click",e=>{if(e.target===box)close()});
document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(idx-1);if(e.key==="ArrowRight")show(idx+1)});
const nav=document.querySelector(".nav");document.querySelector(".menu-btn").addEventListener("click",()=>nav.classList.toggle("open"));
document.querySelector(".search-btn").addEventListener("click",()=>document.querySelector(".search-panel").classList.toggle("open"));
const search=document.getElementById("siteSearch");search.addEventListener("input",()=>{const q=search.value.trim().toLowerCase();document.querySelectorAll(".searchable").forEach(el=>el.classList.toggle("hidden-search",q&&!el.innerText.toLowerCase().includes(q)))});
