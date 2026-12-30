// Anonymous visit counter for talgroder.com: a random id kept on the device. No names, no IPs.
(function(){
var U='https://sphylbpcfxfiivzajpdu.supabase.co/rest/v1/rpc/tg_log',K='sb_publishable_mPRJs91szPHamdVLkOXajw_n5Ud4f9J';
try{if(localStorage.getItem('tgMe')==='1')return}catch(e){}
if(!/(^|\.)talgroder\.com$/.test(location.hostname)||navigator.webdriver)return;
var page=/^\/harmony(\/|$)/.test(location.pathname)?'harmony':'home';
function uid(){try{return crypto.randomUUID()}catch(e){return'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,function(){return(Math.random()*16|0).toString(16)})}}
function keep(n,k){try{var s=window[n],v=s.getItem(k);if(!v){v=uid();s.setItem(k,v)}return v}catch(e){return uid()}}
var player=keep('localStorage','tgP'),session=keep('sessionStorage','tgS');
function source(){var r=document.referrer,h;if(!r)return'direct';try{h=new URL(r).hostname}catch(e){return'other'}
if(h===location.hostname)return'my site';if(/whatsapp|wa\.me/.test(h))return'whatsapp';if(/linkedin|lnkd/.test(h))return'linkedin';if(/google\./.test(h))return'google';if(/ashby/.test(h))return'job form';return h.replace(/^www\./,'')}
var src=source(),dev=matchMedia('(pointer:coarse)').matches?'phone':'computer';
function log(n,l){try{fetch(U,{method:'POST',keepalive:true,headers:{apikey:K,'Content-Type':'application/json'},body:JSON.stringify({p_name:n,p_page:page,p_player:player,p_session:session,p_label:l||null,p_source:src,p_device:dev})}).catch(function(){})}catch(e){}}
log('visit');
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#nav button,.sub button,a[href*="wa.me"]');if(!t)return;t.tagName==='A'?log('meet'):log('open',t.textContent)},true);
var names={v_sales:'The salesman',v_music:'The musical',v_come:'Come with me',v_gloria:'Gloria'},seen={};
document.addEventListener('play',function(e){var m=/(v_\w+)\.mp4/.exec(e.target.currentSrc||e.target.src||''),n=m&&names[m[1]];if(n&&!seen[n]){seen[n]=1;log('play',n)}},true);
})();
