/* Mock-up only: compare colours, remembered between pages */
{
const root=document.documentElement,get=()=>{try{return localStorage.getItem('mock-c')||'0'}catch{return'0'}};
root.dataset.c=get();
addEventListener('DOMContentLoaded',()=>{
 const f=document.createElement('fieldset');f.id='pick';f.setAttribute('aria-label','Compare colours, mock-up only');
 f.innerHTML=['White','Sea','Night'].map((n,i)=>`<label><input type="radio" name="c" id="c${i}" value="${i}"${i==root.dataset.c?' checked':''}>${n}</label>`).join('');
 document.querySelector('header').append(f);
 f.addEventListener('input',e=>{root.dataset.c=e.target.value;try{localStorage.setItem('mock-c',e.target.value)}catch{}dispatchEvent(new Event('colour'))});
});
}
