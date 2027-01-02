(function(){
 "use strict";
 if(window.__NEL_ADSENSE_INITIALIZED__)return;
 window.__NEL_ADSENSE_INITIALIZED__=true;
 const config=window.NEL_SITE_CONFIG?.adsense;
 if(!config?.enabled||!/^ca-pub-\d{10,20}$/.test(config.client||""))return;
 const src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+encodeURIComponent(config.client);
 const hasOfficial=()=>!!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]');
 const ensure=()=>{
  if(hasOfficial())return;
  const script=document.createElement("script");
  script.async=true;
  script.crossOrigin="anonymous";
  script.fetchPriority="low";
  script.src=src;
  document.head.appendChild(script);
 };
 const loadAdsLate=()=>{
  const start=()=>ensure();
  const afterPaint=()=>{
   requestAnimationFrame(()=>{
    requestAnimationFrame(()=>{
     if("requestIdleCallback" in window)requestIdleCallback(start,{timeout:2000});
     else setTimeout(start,200);
    });
   });
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",afterPaint,{once:true});
  else afterPaint();
 };
 const consented=()=>{
  try{return localStorage.getItem("nel_cookie_consent_v1")==="true";}catch(error){return false;}
 };
 const fill=()=>{
  document.querySelectorAll("[data-ad-key]").forEach(holder=>{
   const slot=config.slots?.[holder.dataset.adKey];
   if(!/^(?!0+$)\d{6,20}$/.test(slot||""))return;
   holder.hidden=false;
   const body=holder.querySelector(".ad-body")||holder;
   if(body.querySelector("ins.adsbygoogle"))return;
   const ad=document.createElement("ins");
   ad.className="adsbygoogle";
   ad.style.display="block";
   ad.dataset.adClient=config.client;
   ad.dataset.adSlot=slot;
   ad.dataset.adFormat="auto";
   ad.dataset.fullWidthResponsive="true";
   body.appendChild(ad);
   try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(error){}
  });
 };
 // Auto ads load after first paint. Manual units still wait for the same
 // advertising consent the cookie banner records, including unfilled handling
 // already provided by the official library and the shared collapse CSS.
 loadAdsLate();
 if(consented())fill();
 else addEventListener("nel:consent-updated",event=>{if(event.detail&&event.detail.analytics)fill();});
})();
