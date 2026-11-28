
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('mainNav');
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const progress=document.getElementById('scrollProgress');
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?(window.scrollY/max)*100:0)+'%';
});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const filterButtons=document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
  filterButtons.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
  const filter=btn.dataset.filter;
  document.querySelectorAll('.project-card').forEach(card=>{
    card.hidden=!(filter==='all'||card.dataset.category===filter);
  });
}));
const sections=[...document.querySelectorAll('main section[id]')];
window.addEventListener('scroll',()=>{
  let current='home';
  sections.forEach(section=>{if(window.scrollY>=section.offsetTop-150)current=section.id;});
  nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+current));
});
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('senderName').value.trim();
  const email=document.getElementById('senderEmail').value.trim();
  const message=document.getElementById('senderMessage').value.trim();
  const subject=encodeURIComponent('Portfolio contact from '+name);
  const body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+message);
  window.location.href='mailto:hassanmasood4460@gmail.com?subject='+subject+'&body='+body;
});
document.getElementById('year').textContent=new Date().getFullYear();

// Animated intro role rotation
const roleNode=document.getElementById('typingRole');
if(roleNode){
  const roles=['Cybersecurity Learner','Digital Marketing Learner','Python & Data Analysis','Data Management'];
  let roleIndex=0, charIndex=roles[0].length, deleting=false;
  function typeRole(){
    const current=roles[roleIndex];
    if(!deleting){
      charIndex++;
      roleNode.textContent=current.slice(0,charIndex);
      if(charIndex>=current.length){deleting=true;setTimeout(typeRole,1450);return;}
      setTimeout(typeRole,72);
    }else{
      charIndex--;
      roleNode.textContent=current.slice(0,charIndex);
      if(charIndex<=0){deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,300);return;}
      setTimeout(typeRole,34);
    }
  }
  setTimeout(typeRole,1450);
}
// Reveal individual cards in sequence as they enter the viewport
document.querySelectorAll('.skills-grid,.projects-grid,.timeline,.contact-grid,.mini-cards').forEach(group=>{
  [...group.children].forEach((child,index)=>{
    child.classList.add('reveal-child');
    child.style.transitionDelay=(index*110)+'ms';
    const childObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add('visible');childObserver.unobserve(entry.target);}
      });
    },{threshold:.12});
    childObserver.observe(child);
  });
});
