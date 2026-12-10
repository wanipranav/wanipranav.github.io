(() => {
 const root=document.documentElement, theme=document.querySelector('#theme-toggle');
 let current='dark'; try {const saved=localStorage.getItem('pw-theme'); if(saved==='light'||saved==='dark')current=saved;} catch{}
 function setTheme(value){root.dataset.theme=value;theme.innerHTML=value==='dark'?'☀ <span>Light</span>':'☾ <span>Dark</span>';theme.setAttribute('aria-label',`Switch to ${value==='dark'?'light':'dark'} theme`);try{localStorage.setItem('pw-theme',value)}catch{}}
 setTheme(current);theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
 const filters=[...document.querySelectorAll('[data-filter]')], projects=[...document.querySelectorAll('.project')], count=document.querySelector('#project-count');
 filters.forEach(button=>button.addEventListener('click',()=>{const f=button.dataset.filter;filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let n=0;projects.forEach(p=>{p.hidden=f!=='all'&&!p.dataset.category.split(' ').includes(f);if(!p.hidden)n++});count.textContent=`${String(n).padStart(2,'0')} ${n===1?'project':'projects'}`;}));
 document.querySelector('#year').textContent=new Date().getFullYear();
})();
