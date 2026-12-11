function $(s){return document.querySelector(s)}
function fmt(s){var m=Math.floor(s/60),d=s%60;return m+":"+(d<10?"0":"")+d}
function tabs(){document.querySelectorAll(".tab").forEach(function(b){b.setAttribute("aria-selected",b.dataset.v===view)})}
function stop(){clearInterval(timer);timer=null;S=null}
function render(){tabs();if(view==="bentuk")bentuk();else if(view==="diag")diag();else if(view==="rapor")rapor();else if(view==="panduan"){panduan();app.insertAdjacentHTML("beforeend",PLK)}else if(view==="materi")materi();else if(view==="daftar")daftar();else latihan()}
var app=document.getElementById("app"),view="panduan",selTopic="aljabar",S=null,timer=null;
document.querySelectorAll(".tab").forEach(function(b){b.onclick=function(){view=b.dataset.v;if(view!=="latihan"||!S||S.done){stop()}render()}});
