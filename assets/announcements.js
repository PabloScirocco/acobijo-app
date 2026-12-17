/* The October closure announcement is retired permanently.
   Clean up older restored pages without changing seasonal opening hours. */
(function(){
'use strict';
function removeRetiredNotice(){
 document.getElementById('homeClosureNotice')?.remove();
}
removeRetiredNotice();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',removeRetiredNotice,{once:true});
window.addEventListener('pageshow',removeRetiredNotice);
})();
