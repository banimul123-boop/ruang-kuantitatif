// buang data tersimpan yang bentuknya tidak sesuai
['pkpm-topik','pkpm-riwayat','pkpm-daftar','pkpm-cepat'].forEach(function(k){try{var raw=localStorage.getItem(k);if(raw===null)return;var v=null;try{v=JSON.parse(raw)}catch(e){}var ok=v!==null&&(k==='pkpm-riwayat'?Array.isArray(v)&&v.every(function(x){return x&&typeof x==='object'}):typeof v==='object'&&!Array.isArray(v));if(!ok)localStorage.removeItem(k)}catch(e){}});
function simpanST(){try{localStorage.setItem('pkpm-topik',JSON.stringify(ST))}catch(e){}}
function catat(q,benar){if(!q.t)return;var x=ST[q.t]||(ST[q.t]={b:0,n:0});x.n++;if(benar)x.b++;simpanST()}
function save(){try{var h=JSON.parse(localStorage.getItem("pkpm-riwayat")||"[]");h.push({nama:S.nama,skor:S.skor,total:S.list.length,waktu:S.t});localStorage.setItem("pkpm-riwayat",JSON.stringify(h.slice(-20)))}catch(e){}}
