/* ===== Edit isi kartu di sini ===== */
const PROFILE={
  name:"Melvin", role:"UI/UX Designer", tag:"Portfolio",
  photo:"img/melvin1.jpeg",                       // taruh foto di folder yang sama; kalau tidak ada, tampil inisial
  lead:"FrontEnd Developer and UI/UX Design interest to make something new.",
  chips:["UI/UX","FrontEnd","FullStak Dev","AI"],
  foot:["2026","Putar karaktermu ↻"],
  aboutTitle:"About Me",
  about:["Hi! I'm an Smart City Information Systems student with an interest in Front-End Development and UI/UX Design.","Enjoy exploring technology, creating user-friendly interfaces, and learning new skills to turn creative ideas into meaningful digital experiences."],
  facts:[["Lokasi","Bandung, Indonesia"],["Email","mlnaazmii67@gmail.com"],["Status","Terbuka untuk proyek/kerja"]]
};
/* Posisi/ukuran kartu relatif terhadap karakter */
const S={w:.75,h:1.05,x:-.35,y:.09,z:.23,tilt:0,t:.04};
/* ================================== */

const $=id=>document.getElementById(id);
const mv=$("mv"),slab=$("slab"),world=$("world"),pivot=$("pivot"),stage=$("scene");

function applyResponsiveLayout() {
  const isMobile = window.innerWidth <= 768;

  // HP: skala 0.55 & geser kiri -18vw | Desktop: skala 0.7 & geser kiri -20vw
  const activeScale = isMobile ? 0.55 : 0.7;
  const activePosX  = isMobile ? -4  : -1;
  const activePosY  = isMobile ? -7   : 0;

  stage.style.setProperty("--scale", activeScale);
  stage.style.transform = `translate(${activePosX}vw, ${activePosY}vh)`;
}

applyResponsiveLayout();

slab.innerHTML=Array.from({length:9},(_,i)=>`<i class="edge" style="--i:${i}"></i>`).join("")+
`<div class="face front"><div class="head"><div class="photo" id="ph">${PROFILE.name[0]}</div><div><div class="tag">${PROFILE.tag}</div><div class="name">${PROFILE.name}</div><div class="role">${PROFILE.role}</div></div></div>
 <p class="lead">${PROFILE.lead}</p><div class="chips">${PROFILE.chips.map(c=>`<span>${c}</span>`).join("")}</div><div class="spacer"></div>
 <div class="foot"><span>${PROFILE.foot[0]}</span><span>${PROFILE.foot[1]}</span></div></div>
 <div class="face back"><h2>${PROFILE.aboutTitle}</h2>${PROFILE.about.map(t=>`<p>${t}</p>`).join("")}
 <ul class="facts">${PROFILE.facts.map(f=>`<li><b>${f[0]}</b><span>${f[1]}</span></li>`).join("")}</ul></div>`;
const img=new Image();img.alt="";img.onload=()=>{$("ph").textContent="";$("ph").appendChild(img)};img.src=PROFILE.photo;

let dims=null;
function update(){
  if(!dims)return;
  const H=stage.clientHeight,fov=mv.getFieldOfView()*Math.PI/180,P=H/(2*Math.tan(fov/2)),o=mv.getCameraOrbit();
  const k=P/o.radius,Hp=dims.y*k,w=S.w*Hp,h=S.h*Hp;       // px per meter at the target plane
  world.style.perspective=P+"px";
  pivot.style.transform=`rotateY(${-o.theta}rad)`;        // card follows the camera orbit
  slab.style.cssText=`width:${w}px;height:${h}px;left:${-w/2}px;top:${-h/2}px;font-size:${w/22}px;--t:${S.t*Hp}px;--sheen:${(o.theta/Math.PI*50+50)%100};`+
    `transform:translate3d(${S.x*Hp}px,${-S.y*Hp}px,${-S.z*Hp}px) rotateX(${S.tilt}deg)`;
  world.classList.toggle("over",Math.cos(o.theta)<0);     // card passes in front of the character when seen from behind
}
mv.addEventListener("load",()=>{
  const d=mv.getDimensions();dims={x:d.x,y:d.y,z:d.z};
  $("msg").style.display="none";update();
});
mv.addEventListener("camera-change",update);
mv.addEventListener("error",()=>{$("msg").style.display="block"});
addEventListener("resize",()=>{
  applyResponsiveLayout();
  update();
});
if ($("pick")) {
  $("pick").onchange=e=>{const f=e.target.files[0];if(f){dims=null;mv.src=URL.createObjectURL(f)}};
} // ini 3D js // 