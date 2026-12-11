var renderAsli=render;
function pertama(sub){return TOP.filter(function(t){return t.sub===sub})[0].id}
function buka(v){if(v==='materi-pk'||v==='materi-pm'){var sub=v.slice(-2).toUpperCase();if(topik(selTopic).sub!==sub)selTopic=pertama(sub);v='materi'}
  if(v!=='latihan'||!S||S.done)stop();view=v;render();window.scrollTo(0,0)}
function kartu(v,j,k){return '<button data-ke="'+v+'"><b>'+j+'</b><span>'+k+'</span></button>'}
function beranda(){app.innerHTML='<section class="sheet"><h2>Asah Nalar, Kuasai Kuantitatif.</h2><p>Belajar Pengetahuan Kuantitatif (PK) dan Penalaran Matematika (PM) untuk persiapan SNBT: baca materi, berlatih, lalu lihat topik yang masih lemah.</p></section><div class="kartu">'+
  kartu('materi-pk','Materi PK',TOP.filter(function(t){return t.sub==='PK'}).length+' topik dengan contoh soal')+kartu('materi-pm','Materi PM',TOP.filter(function(t){return t.sub==='PM'}).length+' topik berbasis situasi')+
  kartu('latihan','Latihan soal','Paket 20 soal dalam empat bentuk')+kartu('diag','Tes diagnostik','10 soal untuk saran awal')+kartu('simulasi','Simulasi','Latihan berhitung mundur')+kartu('rapor','Progres belajar','Hasil per topik di perangkat ini')+
  '</div><section class="sheet"><p>Ruang Kuantitatif adalah sumber belajar independen, bukan situs resmi SNPMB, dan soalnya bukan soal resmi SNBT.</p></section>'}
function tentang(){app.innerHTML='<section class="sheet"><h2>Tentang</h2><p>Ruang Kuantitatif membantu siswa SMA dan calon peserta SNBT berlatih PK dan PM.</p><h3>Independensi</h3><p>Situs ini tidak berafiliasi dengan SNPMB. Informasi resmi ada di snpmb.id.</p><h3>Isi</h3><p>Soal dibuat untuk latihan. Salah satu rujukan materi adalah buku Wangsit PK dan PM. Versi ini masih uji coba dan isinya belum ditinjau menyeluruh.</p><h3>Data kamu</h3><p>Tidak ada akun. Progres tersimpan di peramban perangkat ini dan tidak tersinkron ke perangkat lain.</p></section>'}
function simulasi(){app.innerHTML='<section class="sheet"><h2>Simulasi latihan</h2><p>Bukan simulasi resmi SNBT. PK 20 soal, 20 menit. PM 20 soal, 42,5 menit.</p></section><div class="kartu">'+
  kartu('c-PK','PK · 4 bentuk soal','Semua soal dalam satu halaman')+kartu('c-PM','PM · 4 bentuk soal','Semua soal dalam satu halaman')+kartu('s-PK','PK · pilihan ganda','Satu per satu, bisa ditandai ragu')+kartu('s-PM','PM · pilihan ganda','Satu per satu, bisa ditandai ragu')+'</div>'}
function tambah(h){app.insertAdjacentHTML('beforeend',h)}
render=function(){
  if(view==='beranda')beranda();else if(view==='tentang')tentang();else if(view==='simulasi')simulasi();else renderAsli();
  if(view==='latihan'&&!S){app.querySelectorAll('#cpk,[data-sim]').forEach(function(e){var s=e.closest('section');if(s)s.remove()});tambah('<div class="kartu">'+kartu('bentuk','Contoh bentuk soal','MCMA, kategori, dan isian singkat')+'</div>')}
  if(view==='rapor')tambah('<div class="kartu">'+kartu('daftar','Daftar materi','Centang topik yang sudah dikuasai')+'</div>');
  var aktif=view;if(view==='materi')aktif='materi-'+topik(selTopic).sub.toLowerCase();if(view==='bentuk')aktif='latihan';if(view==='daftar')aktif='rapor';if(S&&(S.campur||S.total!==undefined))aktif='simulasi';
  document.querySelectorAll('.tab').forEach(function(b){b.setAttribute('aria-selected',b.dataset.v===aktif)});
  document.querySelectorAll('[data-ke]').forEach(function(b){b.onclick=function(){var v=b.dataset.ke;if(v.charAt(1)==='-'){view='latihan';if(v.charAt(0)==='c')mulaiCampur(v.slice(2));else{stop();sim(v.slice(2));render()}}else buka(v)}})};
document.querySelectorAll('.tab').forEach(function(b){b.onclick=function(){buka(b.dataset.v)}});
view='beranda';render();
