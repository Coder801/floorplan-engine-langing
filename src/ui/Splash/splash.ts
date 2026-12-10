// The splash's script (ui/Splash), inline right after the element so it runs before the first
// paint. Once per browser session: a later load hides the splash at once ("skip"). Otherwise it
// leaves ("out": corners erased, then a fade) when the fonts and the page have loaded, or after
// SPLASH_MAX_MS, whichever is first. The element stays in the DOM, hidden: React owns it.
// Without script the CSS fades it on its own (Splash.module.css, the fallback delay).

export const SPLASH_ID = "splash";
export const SPLASH_SESSION_KEY = "splash";
/** The longest a visitor waits for the page behind the splash */
export const SPLASH_MAX_MS = 2500;

export const SPLASH_SCRIPT = `(function(){var s=document.getElementById(${JSON.stringify(SPLASH_ID)});if(!s)return;try{if(sessionStorage.getItem(${JSON.stringify(SPLASH_SESSION_KEY)})){s.dataset.state="skip";s.setAttribute("aria-busy","false");return}sessionStorage.setItem(${JSON.stringify(SPLASH_SESSION_KEY)},"1")}catch(e){}var done=false;function out(){if(done)return;done=true;s.dataset.state="out";s.setAttribute("aria-busy","false")}var load=new Promise(function(r){if(document.readyState==="complete")r();else addEventListener("load",function(){r()},{once:true})});Promise.all([document.fonts?document.fonts.ready:null,load]).then(out,out);setTimeout(out,${SPLASH_MAX_MS})})()`;
