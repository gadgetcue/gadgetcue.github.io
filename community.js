/* Community section: bugs, questions and feature requests via giscus (GitHub Discussions).
   Setup: enable Discussions on the repo, install the giscus app, create categories, then paste the three category IDs below. */
(function(){
var CFG={repo:"gadgetcue/gadgetcue.github.io",repoId:"R_kgDOVrmViw",cats:{bug:{name:"Bugs",id:""},q:{name:"Q&A",id:""},feat:{name:"Feature requests",id:""}}};
var path=location.pathname.replace(/^\/|\.html$/g,"")||"home";
if(/^(privacy|terms)$/.test(path))return;
var f=document.querySelector("footer");if(!f)return;
var T=[["bug","Report a bug"],["q","Ask a question"],["feat","Request a feature"]];
var sec=document.createElement("section");sec.id="community";
sec.innerHTML='<div class="w"><div class="cmty"><h2>Community</h2><p class="lead">Report a bug, ask a question or suggest a feature. Sign in with GitHub to post. Supporters who donated get a <span class="dstar">★</span> next to their name.</p><div class="chips" role="tablist">'+
T.map(function(t,i){return'<button type="button" role="tab" data-t="'+t[0]+'" aria-pressed="'+(i==0)+'">'+t[1]+'</button>'}).join("")+'</div><div class="cmty-box" id="cmty-box"></div></div></div>';
f.parentNode.insertBefore(sec,f);
var box=sec.querySelector("#cmty-box"),cur="bug",loaded=false;
function theme(){var d=document.documentElement.getAttribute("data-theme")==="dark";return location.origin+"/giscus-"+(d?"dark":"light")+".css"}
function render(){
  var c=CFG.cats[cur];box.innerHTML="";
  if(!c.id){box.innerHTML='<p class="cmty-off">Comments are opening soon. Meanwhile, reach us on <a href="contact.html">Contact</a>.</p>';return}
  var s=document.createElement("script");s.src="https://giscus.app/client.js";s.async=true;s.crossOrigin="anonymous";
  var a={"data-repo":CFG.repo,"data-repo-id":CFG.repoId,"data-category":c.name,"data-category-id":c.id,"data-mapping":"specific","data-term":path+" · "+cur,"data-strict":"1","data-reactions-enabled":"1","data-emit-metadata":"0","data-input-position":"top","data-theme":theme(),"data-lang":"en","data-loading":"lazy"};
  for(var k in a)s.setAttribute(k,a[k]);box.appendChild(s);
}
function start(){if(loaded)return;loaded=true;render()}
sec.querySelectorAll("[data-t]").forEach(function(b){b.addEventListener("click",function(){
  cur=b.dataset.t;sec.querySelectorAll("[data-t]").forEach(function(x){x.setAttribute("aria-pressed",x===b)});loaded=true;render()})});
if("IntersectionObserver"in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();start()}},{rootMargin:"400px"}).observe(sec)}else start();
new MutationObserver(function(){var fr=box.querySelector("iframe.giscus-frame");if(fr)fr.contentWindow.postMessage({giscus:{setConfig:{theme:theme()}}},"https://giscus.app")}).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
})();
