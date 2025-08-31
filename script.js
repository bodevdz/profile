// Particles init
function initParticles(color) {
  particlesJS("particles-js", {
    particles:{
      number:{value:80},
      size:{value:3},
      color:{value: color},
      line_linked:{enable:true,color:color}
    },
    interactivity:{events:{onhover:{enable:true,mode:"repulse"}}}
  });
}
initParticles("#ffffff");

// Dark mode toggle
const toggle=document.getElementById("darkmode-toggle");
toggle.addEventListener("change",()=>{
  document.body.classList.toggle("light");
  document.querySelector("#particles-js").innerHTML="";
  if(document.body.classList.contains("light")){
    initParticles("#333333");
  } else {
    initParticles("#ffffff");
  }
});

// Ripple effect
document.addEventListener("click",(e)=>{
  const circle=document.createElement("div");
  circle.classList.add("click-effect");
  circle.style.left=`${e.pageX}px`;
  circle.style.top=`${e.pageY}px`;
  document.body.appendChild(circle);
  setTimeout(()=>circle.remove(),600);
});

// Scroll fade-in
const faders=document.querySelectorAll(".fade-in");
const appearOptions={threshold:0.2};
const appearOnScroll=new IntersectionObserver((entries,observer)=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting) return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
},appearOptions);
faders.forEach(fader=>appearOnScroll.observe(fader));

// Typing effect (About)
const text="Xin chào, mình là Bo. Mình chuyên UI/Frontend, animation mượt và tối ưu hiệu suất cho web.";
let i=0;
function typing(){
  if(i<text.length){
    document.getElementById("typing").innerHTML+=text.charAt(i);
    i++;
    setTimeout(typing,50);
  }
}
window.addEventListener("load",typing);

// Contact form
document.getElementById("contact-form").addEventListener("submit",e=>{
  e.preventDefault();
  const name=e.target[0].value;
  const msg=e.target[2].value;
  const messages=document.getElementById("messages");
  const div=document.createElement("div");
  div.textContent=`${name}: ${msg}`;
  messages.appendChild(div);
  e.target.reset();
});
