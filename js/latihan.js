function latihan(){
if(S){if(S.spd){S.done?spdHasil():spdSoal()}else if(S.sim){S.done?(simHasil(),tombolSalah(S.list.filter(function(q,n){return S.ans[n]!==q.k}))):simSoal()}else{S.done?(hasil(),tombolSalah(S.keliru||[])):S.pk?pkSoal():soal()}return}
var hist=[];try{hist=JSON.parse(localStorage.getItem("pkpm-riwayat")||"[]")}catch(e){}
var h=hist.length?'<section class="sheet"><h2>Riwayat terakhir</h2><ul>'+hist.slice(-5).reverse().map(function(r){return "<li>"+r.nama+": "+r.skor+"/"+r.total+" ("+fmt(r.waktu)+")</li>"}).join("")+'</ul></section>':"";
app.innerHTML='<section class="sheet"><h2>Pilih latihan</h2><p>Setiap soal langsung dibahas setelah kamu menjawab. Waktu dihitung selama sesi.</p><div class="chips">'+TOP.map(function(x){return '<button class="chip" data-id="'+x.id+'" aria-pressed="false">'+x.sub+": "+x.nama+'</button>'}).join("")+'<button class="chip" data-id="PK" aria-pressed="false">Campuran PK</button><button class="chip" data-id="PM" aria-pressed="false">Campuran PM</button></div></section>'+pktMenu()+'<section class="sheet"><h2>Simulasi tes</h2><p>Seperti tes sungguhan: hitung mundur, tanpa pembahasan sampai selesai, bisa pindah soal dan menandai soal ragu. Waktu disesuaikan dengan jumlah soal yang tersedia (PK 1 menit per soal, PM 2,125 menit per soal).</p><div class="chips"><button class="chip" data-id="PK" data-sim="1" aria-pressed="false">Simulasi PK</button><button class="chip" data-id="PM" data-sim="1" aria-pressed="false">Simulasi PM</button></div></section>'+spdMenu()+h;
document.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){if(c.dataset.pkt){var z=c.dataset.pkt.split(':');paket(z[0],z[1])}else if(c.dataset.cat){spdCat=c.dataset.cat;latihan()}else if(c.dataset.lv)speed(+c.dataset.lv);else if(c.dataset.sim)sim(c.dataset.id);else start(c.dataset.id)}})}
function start(id){
var ts=TOP.filter(function(x){return x.id===id||x.sub===id});
var list=[];ts.forEach(function(t){t.soal.forEach(function(s){list.push({q:s.q,o:s.o,k:s.k,p:s.p,sub:t.sub,t:t.id})})});
for(var i=list.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=list[i];list[i]=list[j];list[j]=x}
S={nama:ts.length>1?"Campuran "+id:ts[0].sub+": "+ts[0].nama,list:list,i:0,pick:null,skor:0,t:0,done:false};
clearInterval(timer);timer=setInterval(function(){S.t++;var e=$("#clock");if(e)e.textContent=fmt(S.t)},1000);
render()}
function soal(){
var q=S.list[S.i],ans=S.pick!==null;
app.innerHTML='<section class="sheet"><div class="bar"><span>'+S.nama+' · soal '+(S.i+1)+' dari '+S.list.length+'</span><span id="clock">'+fmt(S.t)+'</span></div><div class="prog"><i style="width:'+(S.i/S.list.length*100)+'%"></i></div><span class="tag">'+q.sub+'</span><p class="q">'+q.q+'</p>'+
q.o.map(function(o,n){var c="";if(ans){if(n===q.k)c=" ok";else if(n===S.pick)c=" bad"}return '<button class="opt'+c+'" data-n="'+n+'"'+(ans?" disabled":"")+'>'+"ABCDE"[n]+". "+o+'</button>'}).join("")+
(ans?'<div class="exp"><b>'+(S.pick===q.k?"Benar.":"Belum tepat.")+'</b> '+q.p+'</div><button class="btn" id="next">'+(S.i+1===S.list.length?"Lihat hasil":"Soal berikutnya")+'</button>':"")+'</section><button class="btn alt" id="quit">Hentikan latihan</button>';
document.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){S.pick=+b.dataset.n;if(S.pick===q.k)S.skor++;catat(q,S.pick===q.k);if(S.pick!==q.k)(S.keliru||(S.keliru=[])).push(q);if(S.diag&&S.pick!==q.k)S.salah.push(q.t);soal()}});
var nx=$("#next");if(nx)nx.onclick=function(){S.pick=null;S.i++;if(S.i>=S.list.length){S.done=true;clearInterval(timer);save()}render()};
$("#quit").onclick=function(){stop();render()}}
function spdMenu(){var best={};try{best=JSON.parse(localStorage.getItem('pkpm-cepat')||'{}')}catch(e){}
return '<section class="sheet"><h2>Latihan kecepatan</h2><p>10 soal acak per sesi. Ketik jawaban angka lalu tekan Enter. Tiap soal punya batas waktu; jika habis, soal dihitung salah dan otomatis lanjut.</p><h3>Jenis soal</h3><div class="chips">'+CATS.map(function(c){return '<button class="chip" data-cat="'+c[0]+'" aria-pressed="'+(c[0]===spdCat)+'">'+c[1]+'</button>'}).join('')+'</div><h3>Pilih level</h3><div class="chips">'+[1,2,3].map(function(l){var b=best[spdCat+l];return '<button class="chip" data-lv="'+l+'" aria-pressed="false">'+LV[l][0]+' · '+LV[l][1]+' detik/soal'+(b!==undefined?' · terbaik '+b+'/10':'')+'</button>'}).join('')+'</div></section>'}
function speed(lv){var list=[];for(var i=0;i<10;i++){var c=spdCat==='mix'?pick(['hit','alj','per','pow','pec','ptd','rat']):spdCat;list.push(GEN[c](lv))}
var nm=CATS.filter(function(c){return c[0]===spdCat})[0][1]+' · '+LV[lv][0];
S={spd:true,cat:spdCat,lv:lv,nama:nm,list:list,i:0,skor:0,log:[],lim:LV[lv][1],qs:0,t:0,done:false};spdSoal()}
function spdSoal(){clearInterval(timer);var q=S.list[S.i];S.qs=Date.now();
app.innerHTML='<section class="sheet"><div class="bar"><span>'+S.nama+' · soal '+(S.i+1)+' dari 10</span><span id="clock">'+S.lim+'</span></div><div class="prog"><i id="tb" style="width:100%"></i></div><p class="q" style="font-weight:700;font-size:clamp(1.6rem,6vw,2.4rem);line-height:1.3;font-family:Bricolage Grotesque,sans-serif">'+q.q+'</p><div class="row"><input id="ans" inputmode="decimal" autocomplete="off" aria-label="Jawaban" style="font-size:1.4rem;padding:8px 12px;width:9em;border:2px solid var(--ink);border-radius:8px;background:var(--card);color:var(--ink)"><button class="btn" id="ok">Jawab</button></div></section><button class="btn alt" id="quit">Hentikan latihan</button>';
$('#ok').onclick=function(){spdSubmit($('#ans').value)};$('#ans').onkeydown=function(e){if(e.key==='Enter')spdSubmit(this.value)};$('#ans').focus();
$('#quit').onclick=function(){stop();render()};
timer=setInterval(function(){var left=S.lim-(Date.now()-S.qs)/1000;var b=$('#tb');if(b)b.style.width=Math.max(left/S.lim*100,0)+'%';var c=$('#clock');if(c)c.textContent=Math.max(Math.ceil(left),0);if(left<=0)spdSubmit(null)},100)}
function bacaAngka(v){var t=String(v).trim();if(/^-?[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t))t=t.replace(/\./g,'');return parseFloat(t.replace(',','.'))}
function spdSubmit(v){var q=S.list[S.i];if(v!==null&&String(v).trim()==='')return;var el=Math.min((Date.now()-S.qs)/1000,S.lim);var g=v===null?null:bacaAngka(v);var ok=g===q.a;S.log.push({q:q.q,a:q.a,g:g,ok:ok});if(ok)S.skor++;S.t+=el;S.i++;if(S.i>=10)spdEnd();else spdSoal()}
function spdEnd(){clearInterval(timer);S.done=true;S.t=Math.round(S.t);save();try{var b=JSON.parse(localStorage.getItem('pkpm-cepat')||'{}');var k=S.cat+S.lv;if(b[k]===undefined||S.skor>b[k]){b[k]=S.skor;localStorage.setItem('pkpm-cepat',JSON.stringify(b))}}catch(e){}render()}
function spdHasil(){var salah=S.log.filter(function(r){return !r.ok});var c=S.cat,l=S.lv;
var msg=S.skor>=9&&l<3?'Sangat cepat dan tepat. Coba level berikutnya.':S.skor>=9?'Luar biasa. Pertahankan dengan jenis soal lain.':S.skor>=6?'Bagus. Ulangi sampai konsisten 9 atau 10 benar.':'Perlambat sedikit dulu agar akurat, lalu naikkan kecepatan. Ulangi di level ini.';
app.innerHTML='<section class="sheet"><h2>Hasil latihan kecepatan</h2><p>'+S.nama+'</p><div class="score">'+S.skor+' / 10</div><p>Rata-rata waktu: '+(S.t/10).toFixed(1)+' detik per soal (batas '+S.lim+' detik). '+msg+'</p><div class="row"><button class="btn" id="again">Ulangi</button><button class="btn alt" id="menu">Kembali ke menu</button></div></section>'+(salah.length?'<section class="sheet"><h2>Yang perlu diperbaiki</h2>'+salah.map(function(r){return '<div class="exp">'+r.q+' <b>Kunci: '+r.a+'</b> ('+(r.g===null?'waktu habis':'jawabanmu '+r.g)+')</div>'}).join('')+'</section>':'');
$('#again').onclick=function(){spdCat=c;speed(l)};$('#menu').onclick=function(){stop();render()}}
function pktMenu(){return '<section class="sheet"><h2>Paket soal per materi</h2><p>Soal dibuat acak setiap kali paket dibuka, jadi bisa diulang tanpa menghafal. Pilih tingkat Mudah, Sedang, Sulit, atau Gabungan (urut dari mudah ke sulit).</p>'+TOP.filter(function(t){return PG[t.id]}).map(function(t){return '<h3><span class="tag">'+t.sub+'</span>'+t.nama+'</h3><div class="chips">'+[['1','Mudah (20 soal)'],['2','Sedang (20 soal)'],['3','Sulit (20 soal)'],['g','Gabungan (20 soal)']].map(function(x){return '<button class="chip" data-pkt="'+t.id+':'+x[0]+'" aria-pressed="false">'+x[1]+'</button>'}).join('')+'</div>'}).join('')+'<h3>Gabungan semua materi</h3><div class="chips"><button class="chip" data-pkt="PK:g" aria-pressed="false">Gabungan PK ('+TOP.filter(function(t){return t.sub==='PK'}).length*3+' soal)</button><button class="chip" data-pkt="PM:g" aria-pressed="false">Gabungan PM ('+TOP.filter(function(t){return t.sub==='PM'}).length*3+' soal)</button></div></section>'}
function angka(o){var m=String(o).replace(/−/g,'-').trim().match(/^(?:Rp\s?)?(-?\d[\d.,]*)\s*(?:%|°|cm²|cm³|cm|m²|m³|m|km|liter|menit|jam|hari|orang)?$/);return m?bacaAngka(m[1]):null}
function isiPernyataan(q,o){var i=q.q.lastIndexOf('...');return i<0?q.q+' Jawaban: <b>'+o+'</b>':q.q.slice(0,i)+'<b>'+o+'</b>'+q.q.slice(i+3)}
function buatPaket(topiks,lv){var L=[],pakai={};
function ambil(n,syarat){var q,c=0;do{var id=topiks[n%topiks.length],l=lv==='g'?Math.min(2,Math.floor(L.length*3/20)):lv-1;q=PG[id][l]();q.t=id;c++}while(c<60&&(pakai[q.q+q.o[q.k]]||(syarat&&!syarat(q))));pakai[q.q+q.o[q.k]]=1;return q}
var n=0;for(var i=0;i<20;i++){var j='pmpki'[i%5];
if(j==='p')L.push(ambil(n++));
else if(j==='i'){var q=ambil(n++,function(x){return angka(x.o[x.k])!==null}),v=angka(q.o[q.k]);if(v===null){L.push(q)}else L.push({j:'i',t:q.t,sub:q.sub,q:q.q,v:v,teks:q.o[q.k],p:q.p})}
else{var num=j==='m'?4:3,it=[],benar=[];for(var a=0;a<num;a++)benar.push(rnd(0,1));if(benar.indexOf(1)<0)benar[rnd(0,num-1)]=1;if(j==='k'&&benar.indexOf(0)<0)benar[rnd(0,num-1)]=0;
for(a=0;a<num;a++){var x=ambil(n),salah=x.o.filter(function(o,m){return m!==x.k});it.push({s:isiPernyataan(x,benar[a]?x.o[x.k]:salah[rnd(0,salah.length-1)]),b:benar[a],p:x.p,t:x.t})}
n++;L.push({j:j,t:it[0].t,sub:topik(it[0].t).sub,it:it,q:j==='m'?'Pilih SEMUA pernyataan yang benar.':'Tentukan Benar atau Salah untuk tiap pernyataan.'})}}
return L}
function paket(id,lv){var L,nm;
if(id==='PK'||id==='PM'){L=buatPaket(acakDari(TOP.filter(function(t){return t.sub===id}).map(function(t){return t.id})),'g');nm='Gabungan '+id+' · mudah ke sulit'}
else{L=buatPaket([id],lv);nm=topik(id).nama+' · '+(lv==='g'?'Gabungan':['Mudah','Sedang','Sulit'][lv-1])}
S={pk:true,nama:nm,list:L,i:0,pick:null,jwb:null,skor:0,t:0,done:false,redo:function(){paket(id,lv)}};clearInterval(timer);timer=setInterval(function(){S.t++;var e=$('#clock');if(e)e.textContent=fmt(S.t)},1000);render()}
function pkSoal(){var q=S.list[S.i],j=q.j||'p',a=S.jwb,d=a?' disabled':'',isi;
if(j==='p')isi=q.o.map(function(o,n){var c=a?(n===q.k?' ok':n===a.v?' bad':''):'';return '<button class="opt'+c+'" data-n="'+n+'"'+d+'>'+'ABCDE'[n]+'. '+o+'</button>'}).join('');
else if(j==='i')isi='<p><label>Jawaban (angka): <input id="isian" inputmode="decimal" value="'+(a?String(a.v).replace(/"/g,''):'')+'"'+d+' style="font:inherit;padding:8px"></label></p>';
else isi=q.it.map(function(x,n){var kunci=a?'<br><small>Kunci: '+(x.b?'Benar':'Salah')+'. '+x.p+'</small>':'';return j==='m'?'<div><label><input type="checkbox" id="c'+n+'"'+(a&&a.v[n]?' checked':'')+d+'> '+x.s+'</label>'+kunci+'</div><hr>':'<div>'+x.s+'<br><label><input type="radio" name="r'+n+'" id="b'+n+'"'+(a&&a.v[n]===1?' checked':'')+d+'> Benar</label> <label><input type="radio" name="r'+n+'" id="s'+n+'"'+(a&&a.v[n]===0?' checked':'')+d+'> Salah</label>'+kunci+'</div><hr>'}).join('');
app.innerHTML='<section class="sheet"><div class="bar"><span>'+S.nama+' · soal '+(S.i+1)+' dari '+S.list.length+'</span><span id="clock">'+fmt(S.t)+'</span></div><div class="prog"><i style="width:'+(S.i/S.list.length*100)+'%"></i></div><span class="tag">'+JENIS[j]+'</span><div class="q">'+q.q+'</div>'+isi+'<p id="pesan" role="status">'+(a?'<b>'+(a.ok?'Tepat.':'Belum tepat.')+'</b> '+(j==='p'?q.p:j==='i'?'Kunci: '+q.teks+'. '+q.p:''):'')+'</p><div class="row">'+(a?'<button class="btn" id="lanjut">'+(S.i+1<S.list.length?'Lanjut':'Lihat hasil')+'</button>':j==='p'?'':'<button class="btn" id="periksa">Periksa</button>')+'<button class="btn alt" id="keluar">Keluar</button></div></section>';
function nilai(v,ok){S.jwb={v:v,ok:ok};if(ok)S.skor++;else(S.keliru||(S.keliru=[])).push(q);catat(q,ok);pkSoal()}
document.querySelectorAll('.opt').forEach(function(b){b.onclick=function(){nilai(+b.dataset.n,+b.dataset.n===q.k)}});
var c=$('#periksa');if(c)c.onclick=function(){var v,ok;
if(j==='i'){v=$('#isian').value.trim();if(!v){$('#pesan').textContent='Isi jawaban dulu.';return}ok=angka(v)===q.v}
else if(j==='m'){v=q.it.map(function(x,n){return $('#c'+n).checked?1:0});if(v.indexOf(1)<0){$('#pesan').textContent='Pilih minimal satu.';return}ok=q.it.every(function(x,n){return v[n]===x.b})}
else{v=q.it.map(function(x,n){return $('#b'+n).checked?1:$('#s'+n).checked?0:-1});if(v.indexOf(-1)>=0){$('#pesan').textContent='Lengkapi semua baris.';return}ok=q.it.every(function(x,n){return v[n]===x.b})}
nilai(v,ok)};
var l=$('#lanjut');if(l)l.onclick=function(){S.jwb=null;if(S.i+1<S.list.length)S.i++;else{S.done=true;clearInterval(timer);save()}render()};
$('#keluar').onclick=function(){stop();render()}}
function ulangSalah(list){stop();S={pk:true,jwb:null,nama:'Ulangi soal yang salah',list:list.slice(),i:0,pick:null,skor:0,t:0,done:false,redo:function(){ulangSalah(list)}};timer=setInterval(function(){S.t++;var e=$('#clock');if(e)e.textContent=fmt(S.t)},1000);view='latihan';render()}
function tombolSalah(list){if(!list.length)return;app.insertAdjacentHTML('beforeend','<button class="btn" id="salahLagi">Ulangi '+list.length+' soal yang salah</button>');$('#salahLagi').onclick=function(){ulangSalah(list)}}
function bentuk(){var l=BS.filter(function(x){return x[0]===bj});
app.innerHTML='<section class="sheet"><h2>Latihan bentuk soal</h2><p>Pilihan ganda biasa ada di menu Latihan soal.</p><div class="chips">'+Object.keys(NB).map(function(j){return '<button class="chip" data-j="'+j+'" aria-pressed="'+(j===bj)+'">'+NB[j]+'</button>'}).join('')+'</div></section>'+l.map(function(x,n){var isi=x[0]==='i'?'<p><input inputmode="decimal" id="i'+n+'" aria-label="Jawaban" style="font:inherit;padding:8px"></p>':x[3].map(function(o,i){return x[0]==='m'?'<p><label><input type="checkbox" name="s'+n+'" value="'+i+'"> '+o+'</label></p>':'<p>'+o+'<br><label><input type="radio" name="s'+n+'_'+i+'" value="1"> Benar</label> <label><input type="radio" name="s'+n+'_'+i+'" value="0"> Salah</label></p>'}).join('');return '<section class="sheet"><p><b>'+(n+1)+'.</b> '+x[2]+'</p>'+isi+'<button class="btn" data-c="'+n+'">Periksa</button><p id="h'+n+'" role="status"></p></section>'}).join('');
document.querySelectorAll('[data-j]').forEach(function(b){b.onclick=function(){bj=b.dataset.j;bentuk()}});
document.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var n=+b.dataset.c,x=l[n],out=$('#h'+n),j;
if(x[0]==='i'){var v=$('#i'+n).value.trim();j=v?[bacaAngka(v)===x[4]]:null}
else if(x[0]==='m'){var c=x[3].map(function(o,i){return $('input[name="s'+n+'"][value="'+i+'"]').checked?1:0});j=c.indexOf(1)<0?null:[c.join()===x[4].join()]}
else{var a=x[3].map(function(o,i){var r=$('input[name="s'+n+'_'+i+'"]:checked');return r?+r.value:-1});j=a.indexOf(-1)>=0?null:[a.join()===x[4].join()]}
if(!j){out.textContent='Lengkapi jawaban dulu.';return}
var kunci=x[0]==='i'?x[4]:x[0]==='m'?x[3].filter(function(o,i){return x[4][i]}).join('; '):x[4].map(function(v){return v?'Benar':'Salah'}).join(', ');
out.innerHTML='<b>'+(j[0]?'Tepat.':'Belum tepat.')+'</b> Kunci: '+kunci+'. '+x[5];catat({t:x[1]},j[0]);b.disabled=true}})}
function hasil(){
if(S.diag){diagHasil();return}
var p=Math.round(S.skor/S.list.length*100),msg=p>=80?"Kuat. Coba topik lain atau soal campuran.":p>=50?"Cukup baik. Baca ulang konsep inti pada soal yang salah, lalu ulangi.":"Masih perlu dilatih. Mulai dari contoh soal di menu Materi, lalu ulangi latihan ini.";
app.innerHTML='<section class="sheet"><h2>Hasil latihan</h2><p>'+S.nama+'</p><div class="score">'+S.skor+' / '+S.list.length+'</div><p>Waktu: '+fmt(S.t)+'. '+msg+'</p><div class="row"><button class="btn" id="again">Ulangi</button><button class="btn alt" id="menu">Pilih latihan lain</button></div></section>';
var nama=S.nama,id=null;TOP.forEach(function(t){if(t.sub+": "+t.nama===nama)id=t.id});if(!id)id=nama.slice(-2);
var rd=S.redo;$("#again").onclick=function(){if(rd)rd();else start(id)};$("#menu").onclick=function(){stop();render()}}
