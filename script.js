const menuButton=document.getElementById("menuButton");
const navigation=document.getElementById("navigation");
const progress=document.getElementById("progress");
const year=document.getElementById("year");

if(year) year.textContent=new Date().getFullYear();

if(menuButton&&navigation){
  menuButton.addEventListener("click",()=>{
    const open=navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded",String(open));
    menuButton.setAttribute("aria-label",open?"Close navigation":"Open navigation");
  });
  navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded","false");
    menuButton.setAttribute("aria-label","Open navigation");
  }));
}

let ticking=false;
function updateProgress(){
  const total=document.documentElement.scrollHeight-window.innerHeight;
  const amount=total>0?(window.scrollY/total)*100:0;
  if(progress) progress.style.width=amount+"%";
  ticking=false;
}
window.addEventListener("scroll",()=>{
  if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true;}
},{passive:true});
updateProgress();

const revealItems=document.querySelectorAll(".section,.project,.stack-card,.principles article,.github-banner");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.08});
  revealItems.forEach((item,index)=>{
    item.classList.add("reveal");
    item.style.transitionDelay=(index%4)*70+"ms";
    observer.observe(item);
  });
}else{
  revealItems.forEach(item=>item.classList.add("visible"));
}
