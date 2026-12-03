(function(){
  const KEY='craigsTheme';
  function current(){return document.documentElement.dataset.theme==='dark'?'dark':'light'}
  function apply(theme){theme=theme==='dark'?'dark':'light';document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;try{localStorage.setItem(KEY,theme)}catch{};document.querySelectorAll('.theme-toggle').forEach(btn=>{btn.innerHTML=theme==='dark'?'☾ <span>Dark Mode</span>':'☀ <span>Light Mode</span>';btn.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');btn.setAttribute('aria-pressed',theme==='dark'?'true':'false')})}
  function toggle(){apply(current()==='dark'?'light':'dark')}
  try{apply(localStorage.getItem(KEY)||'light')}catch{apply('light')}
  document.addEventListener('DOMContentLoaded',()=>{if(!document.querySelector('.theme-toggle')){document.querySelectorAll('.header-actions').forEach(actions=>{const btn=document.createElement('button');btn.type='button';btn.className='theme-toggle';btn.onclick=toggle;const auth=actions.querySelector('.auth-button');auth?actions.insertBefore(btn,auth):actions.append(btn)})}apply(current())});
  window.CraigsTheme={apply,toggle,current};
})();
