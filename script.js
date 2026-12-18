document.documentElement.classList.add('js');
const menu=document.querySelector('.menu'),nav=document.querySelector('#nav');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')));
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('form').forEach(form=>{
  const status=form.querySelector('.status'),send=form.querySelector('[type=submit]');
  const steps=[...form.querySelectorAll('fieldset')];
  let i=0,show=()=>{};
  const valid=()=>[...steps[i].querySelectorAll('input,select,textarea')].every(f=>f.reportValidity());
  if(steps.length){
    const back=form.querySelector('#back'),next=form.querySelector('#next');
    show=()=>{steps.forEach((s,n)=>s.hidden=n!==i);back.hidden=i===0;next.hidden=i===steps.length-1;send.hidden=i!==steps.length-1;};
    next.onclick=()=>{if(valid()){i++;show();}};
    back.onclick=()=>{i--;show();};
    form.onkeydown=e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'&&i<steps.length-1){e.preventDefault();next.click();}};
    show();
  }
  form.onsubmit=async e=>{
    e.preventDefault();send.disabled=true;status.textContent='Sending...';
    try{
      const r=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
      if(!r.ok)throw 0;
      form.reset();i=0;show();status.textContent=form.dataset.thanks;
    }catch{status.textContent='Your message was not sent. Please try again or email hannahtemmypr@gmail.com.';}
    send.disabled=false;
  };
});
