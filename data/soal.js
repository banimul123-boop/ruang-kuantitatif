var spdCat='hit',CATS=[['hit','Hitungan sederhana'],['alj','Aljabar sederhana'],['per','Persen'],['pow','Pangkat dan akar'],['pec','Pecahan dan desimal'],['ptd','Pertidaksamaan'],['rat','Perbandingan'],['mix','Campuran']],LV={1:['Level 1 · Pemanasan',20],2:['Level 2 · Cepat',15],3:['Level 3 · Kilat',12]};
var GEN={
hit:function(l){var a,b,c,t=rnd(1,3);
if(l===1){if(t===1){a=rnd(10,99);b=rnd(10,99);return{q:a+' + '+b+' = ?',a:a+b}}if(t===2){a=rnd(30,99);b=rnd(10,a-1);return{q:a+' − '+b+' = ?',a:a-b}}a=rnd(3,9);b=rnd(3,9);return{q:a+' × '+b+' = ?',a:a*b}}
if(l===2){if(t===1){a=rnd(11,30);b=rnd(3,9);return{q:a+' × '+b+' = ?',a:a*b}}if(t===2){b=rnd(6,15);c=rnd(6,15);return{q:(b*c)+' ÷ '+b+' = ?',a:c}}a=rnd(100,400);b=rnd(50,99);c=rnd(10,49);return{q:a+' + '+b+' − '+c+' = ?',a:a+b-c}}
if(t===1){a=rnd(12,48);b=rnd(12,48);c=rnd(3,9);return{q:'('+a+' + '+b+') × '+c+' = ?',a:(a+b)*c}}a=rnd(12,19);b=rnd(11,15);return{q:a+' × '+b+' = ?',a:a*b}},
alj:function(l){var a,b,c,d,x,t=rnd(1,2);
if(l===1){if(t===1){x=rnd(2,30);a=rnd(2,40);return{q:'x = ?  jika x + '+a+' = '+(x+a),a:x}}a=rnd(2,9);x=rnd(2,12);return{q:'x = ?  jika '+a+'x = '+a*x,a:x}}
if(l===2){a=rnd(2,9);x=rnd(2,15);if(t===1){b=rnd(1,30);return{q:'x = ?  jika '+a+'x + '+b+' = '+(a*x+b),a:x}}b=rnd(1,a*x-1);return{q:'x = ?  jika '+a+'x − '+b+' = '+(a*x-b),a:x}}
if(t===1){c=rnd(1,4);a=c+rnd(2,5);x=rnd(2,12);b=rnd(1,20);d=b+(a-c)*x;return{q:'x = ?  jika '+a+'x + '+b+' = '+c+'x + '+d,a:x}}a=rnd(2,6);b=rnd(1,4);x=rnd(5,20);return{q:'x = ?  jika '+a+'(x − '+b+') = '+a*(x-b),a:x}},
per:function(l){var p,n,t=rnd(1,2);
if(l===1){p=pick([10,20,25,50]);n=pick([40,60,80,120,160,200]);return{q:p+'% dari '+n+' = ?',a:p*n/100}}
if(l===2){p=pick([15,30,40,60,75]);n=20*rnd(2,15);return{q:p+'% dari '+n+' = ?',a:p*n/100}}
if(t===1){p=pick([15,35,45]);n=20*rnd(5,25);return{q:n+' naik '+p+'% menjadi = ?',a:n*(100+p)/100}}n=100*rnd(2,9);return{q:n+' diskon 20% lalu 10% menjadi = ?',a:n/100*72}},
pow:function(l){var a,b,k,t=rnd(1,3);
if(l===1){a=rnd(3,12);if(t===1)return{q:'√'+a*a+' = ?',a:a};return{q:a+'² = ?',a:a*a}}
if(l===2){if(t===1){a=rnd(13,25);return{q:a+'² = ?',a:a*a}}if(t===2){a=rnd(2,6);return{q:a+'³ = ?',a:a*a*a}}a=rnd(13,25);return{q:'√'+a*a+' = ?',a:a}}
if(t===1){a=rnd(15,30);b=rnd(11,a-1);return{q:a+'² − '+b+'² = ?',a:a*a-b*b}}if(t===2){k=rnd(6,10);return{q:'2<sup>'+k+'</sup> = ?',a:Math.pow(2,k)}}k=rnd(3,5);return{q:'3<sup>'+k+'</sup> = ?',a:Math.pow(3,k)}},
pec:function(l){var f=function(n){return String(n).replace('.',',')},A,B,d,p,n,t=rnd(1,2);
if(l===1){if(t===1){d=pick([2,3,4,5]);p=rnd(1,d-1);n=d*rnd(2,12);return{q:p+'/'+d+' dari '+n+' = ?',a:n/d*p}}n=2*rnd(2,40);return{q:'0,5 × '+n+' = ?',a:n/2}}
if(l===2){if(t===1){A=rnd(11,99);B=rnd(11,99);return{q:f(A/10)+' + '+f(B/10)+' = ?',a:(A+B)/10}}d=pick([6,8,12]);p=rnd(2,d-1);n=d*rnd(3,12);return{q:p+'/'+d+' dari '+n+' = ?',a:n/d*p}}
if(t===1){A=rnd(2,9);B=rnd(2,9);return{q:f(A/10)+' × '+f(B/10)+' = ?',a:A*B/100}}A=rnd(1,7);B=rnd(1,4);return{q:A+'/4 + '+B+'/2 = ? (tulis desimal)',a:(A+2*B)/4}},
ptd:function(l){var a,b,c;
if(l===1){a=rnd(2,20);b=a+rnd(3,30);return{q:'x = ? (bilangan bulat terkecil) jika x + '+a+' > '+b,a:b-a+1}}
if(l===2){a=rnd(2,9);b=rnd(20,100);return{q:'x = ? (bilangan bulat terbesar) jika '+a+'x < '+b,a:Math.floor((b-1)/a)}}
a=rnd(2,9);b=rnd(1,20);c=rnd(10,60);return{q:'x = ? (bilangan bulat terkecil) jika '+a+'x − '+b+' ≥ '+c,a:Math.ceil((b+c)/a)}},
rat:function(l){var p,q,k,v,t,T,s,m,y,u,t2=rnd(1,2);
if(l===1){p=rnd(1,5);q=p+rnd(1,5);k=rnd(2,12);return{q:'A : B = '+p+' : '+q+', A + B = '+(p+q)*k+'. A = ?',a:p*k}}
if(l===2){v=rnd(30,80);t=rnd(2,5);T=rnd(t+1,9);return{q:'Menempuh '+v*t+' km dalam '+t+' jam. Dengan kecepatan sama, dalam '+T+' jam menempuh ... km = ?',a:v*T}}
if(t2===1){s=pick([100000,200000,500000]);m=rnd(2,12);return{q:'Skala peta 1 : '+s+'. Jarak di peta '+m+' cm. Jarak sebenarnya (km) = ?',a:m*s/100000}}v=rnd(8,15);u=rnd(2,6);y=rnd(7,15);return{q:'Dengan '+u+' liter menempuh '+v*u+' km. Dengan '+y+' liter menempuh ... km = ?',a:v*y}}};
var PG={
aljabar:[
function(){var x=rnd(2,12),a=rnd(2,6),b=rnd(1,9),k=rnd(1,5);return mc('Jika '+a+'x + '+b+' = '+(a*x+b)+', maka nilai x + '+k+' adalah ...',x+k,a+'x = '+a*x+', sehingga x = '+x+'. Maka x + '+k+' = '+(x+k)+'.','PK')},
function(){var x=rnd(5,15),y=rnd(1,x-1);return mc('Jika x + y = '+(x+y)+' dan x − y = '+(x-y)+', maka nilai xy adalah ...',x*y,'Jumlahkan kedua persamaan: 2x = '+2*x+', x = '+x+'. Maka y = '+y+' dan xy = '+x*y+'.','PK')},
null],
persen:[
null,
function(){var z=pick([[20,10],[25,20],[50,20],[10,10]]),n=1000*rnd(2,10),a=n*(100+z[0])*(100-z[1])/10000;return mc('Harga awal sebuah barang '+rp(n)+', naik '+z[0]+'% kemudian turun '+z[1]+'%. Harga akhirnya adalah ...',a,'Faktor pengali '+(100+z[0])+'% × '+(100-z[1])+'%. Harga akhir = '+rp(a)+'.','PK',rp)},
null],
geometri:[
function(){var p=rnd(6,15),l=rnd(3,p-1);return mc('Sebuah persegi panjang berukuran '+p+' cm × '+l+' cm. Kelilingnya adalah ... cm.',2*(p+l),'Keliling = 2 × ('+p+' + '+l+') = '+2*(p+l)+' cm.','PK')},
null,
null],
bilangan:[
null,
null,
null],
barisan:[
function(){var a=rnd(2,10),b=rnd(2,6),n=rnd(8,15);return mc('Suku ke-'+n+' dari barisan '+a+', '+(a+b)+', '+(a+2*b)+', ... adalah ...',a+(n-1)*b,'Beda = '+b+'. U'+n+' = '+a+' + '+(n-1)+' × '+b+' = '+(a+(n-1)*b)+'.','PM')},
function(){var n=pick([10,12,14,20]),a=pick([10000,20000,25000]),b=pick([1000,2000,5000]),s=n/2*(2*a+(n-1)*b);return mc('Seorang anak menabung '+rp(a)+' pada hari pertama, dan setiap hari berikutnya menabung '+rp(b)+' lebih banyak dari hari sebelumnya. Total tabungan setelah '+n+' hari adalah ...',s,'S = '+n+'/2 × (2 × '+a+' + '+(n-1)+' × '+b+') = '+rp(s)+'.','PM',rp)},
function(){var a=rnd(3,12),b=rnd(2,6);return mc('Pada barisan aritmetika, suku ke-3 adalah '+(a+2*b)+' dan suku ke-7 adalah '+(a+6*b)+'. Suku ke-10 adalah ...',a+9*b,'Beda = ('+(a+6*b)+' − '+(a+2*b)+') : 4 = '+b+'. U10 = U7 + 3 × '+b+' = '+(a+9*b)+'.','PM')}],
data:[
function(){var n=rnd(3,5),m=rnd(70,80),r=rnd(1,3),v=m+(n+1)*r;return mc('Rata-rata nilai '+n+' siswa adalah '+m+'. Seorang siswa bernilai '+v+' bergabung. Rata-rata nilai sekarang adalah ...',m+r,'Jumlah baru = '+n+' × '+m+' + '+v+' = '+(n*m+v)+'. Rata-rata = '+(n*m+v)+' : '+(n+1)+' = '+(m+r)+'.','PM')},
function(){var d=[],i;for(i=0;i<7;i++)d.push(rnd(3,20));var s=d.slice().sort(function(a,b){return a-b});return mc('Data waktu tunggu 7 pasien (menit): '+d.join(', ')+'. Median data tersebut adalah ...',s[3],'Setelah diurutkan: '+s.join(', ')+'. Nilai ke-4 adalah '+s[3]+'.','PM')},
function(){var n1,n2,m1,m2;do{n1=pick([10,20,30,40]);n2=pick([10,20,30,40]);m1=rnd(60,90);m2=rnd(60,90)}while((n1*m1+n2*m2)%(n1+n2)!==0);var a=(n1*m1+n2*m2)/(n1+n2);return mc('Kelas A terdiri atas '+n1+' siswa dengan rata-rata '+m1+', dan kelas B terdiri atas '+n2+' siswa dengan rata-rata '+m2+'. Rata-rata gabungan kedua kelas adalah ...',a,'Jumlah nilai = '+n1+' × '+m1+' + '+n2+' × '+m2+' = '+(n1*m1+n2*m2)+'. Rata-rata = '+(n1*m1+n2*m2)+' : '+(n1+n2)+' = '+a+'.','PM')}],
model:[
function(){var a=rnd(5,12)*1000,b=rnd(2,5)*1000,k=rnd(5,15);return mc('Tarif taksi '+rp(a)+' di awal ditambah '+rp(b)+' per km. Biaya perjalanan '+k+' km adalah ...',a+b*k,'Biaya = '+a+' + '+b+' × '+k+' = '+rp(a+b*k)+'.','PM',rp)},
function(){var c=rnd(10,30)*1000,b=rnd(5,10)*1000,d=b+rnd(3,6)*1000,t=rnd(3,8),a=c+(d-b)*t;return mc('Sewa alat A: '+rp(a)+' tetap + '+rp(b)+' per jam. Sewa alat B: '+rp(c)+' tetap + '+rp(d)+' per jam. Biaya keduanya sama setelah ... jam.',t,a+' + '+b+'t = '+c+' + '+d+'t, sehingga '+(a-c)+' = '+(d-b)+'t dan t = '+t+'.','PM')},
function(){var D=rnd(4,12)*5000,A=rnd(2,8)*5000;return mc('3 tiket dewasa dan 2 tiket anak seharga '+rp(3*D+2*A)+', sedangkan 2 tiket dewasa dan 3 tiket anak seharga '+rp(2*D+3*A)+'. Harga 1 tiket dewasa dan 1 tiket anak adalah ...',D+A,'Jumlahkan kedua persamaan: 5 dewasa + 5 anak = '+rp(5*D+5*A)+', sehingga 1 dewasa + 1 anak = '+rp(D+A)+'.','PM',rp)}],
operasi:[
function(){var a=rnd(5,30),b=rnd(2,9),c=rnd(2,9);return mc(a+' + '+b+' × '+c+' = ...',a+b*c,'Kerjakan perkalian dulu: '+b+' × '+c+' = '+b*c+'. Lalu '+a+' + '+b*c+' = '+(a+b*c)+'.','PK')},
function(){var n1=4*rnd(5,20),n2=5*rnd(4,12),r=3*n1/4+2*n2/5;return mc('3/4 dari '+n1+' ditambah 2/5 dari '+n2+' adalah ...',r,'3/4 × '+n1+' = '+3*n1/4+' dan 2/5 × '+n2+' = '+2*n2/5+'. Jumlahnya '+r+'.','PK')},
function(){var a=rnd(12,89);if(rnd(1,2)===1)return mc('Nilai dari '+a+' × 99 + '+a+' adalah ...',a*100,a+' × 99 + '+a+' × 1 = '+a+' × 100 = '+a*100+'.','PK');return mc('Nilai dari '+a+' × 101 − '+a+' adalah ...',a*100,a+' × 101 − '+a+' × 1 = '+a+' × 100 = '+a*100+'.','PK')}],
prima:[
null,
function(){var P=pick([[2,3],[2,5],[3,5],[2,7],[3,7]]),a=rnd(1,3),b=rnd(1,2),n=Math.pow(P[0],a)*Math.pow(P[1],b);return mc('Banyak faktor positif dari '+n+' adalah ...',(a+1)*(b+1),n+' = '+P[0]+sup(a)+' × '+P[1]+sup(b)+'. Banyak faktor = ('+a+' + 1)('+b+' + 1) = '+(a+1)*(b+1)+'.','PK')},
null],
pangkat:[
null,
function(){var m=rnd(1,3),n=rnd(1,3),k=rnd(1,2*m+3*n-1),e=2*m+3*n-k,a=Math.pow(2,e);return mc('Nilai dari 4'+sup(m)+' × 8'+sup(n)+' : 2'+sup(k)+' adalah ...',a,'4'+sup(m)+' = 2'+sup(2*m)+' dan 8'+sup(n)+' = 2'+sup(3*n)+'. Maka 2'+sup(2*m+3*n)+' : 2'+sup(k)+' = 2'+sup(e)+' = '+a+'.','PK',null,[a*2,a*4,a/2,a*8])},
function(){var d=pick([2,3,5]),k1=rnd(2,6),k2=rnd(2,6);return mc('Jika √'+k1*k1*d+' + √'+k2*k2*d+' = c√'+d+', maka nilai c adalah ...',k1+k2,'√'+k1*k1*d+' = '+k1+'√'+d+' dan √'+k2*k2*d+' = '+k2+'√'+d+'. Jadi c = '+(k1+k2)+'.','PK')}],
notasi:[
function(){var n=rnd(1000,9999),u=Math.round(n/100),t=Math.floor(n/10)%10;return mc('Hasil pembulatan '+n.toLocaleString('id-ID')+' ke ratusan terdekat adalah ...',u,'Angka puluhan adalah '+t+(t>=5?' (5 atau lebih), dibulatkan ke atas.':' (kurang dari 5), dibulatkan ke bawah.')+' Hasilnya '+(u*100).toLocaleString('id-ID')+'.','PK',function(v){return (v*100).toLocaleString('id-ID')})},
function(){var a=rnd(2,9),b=rnd(2,9),m=rnd(3,7),n=rnd(2,6),g=a*b>=10,p=g?m+n+1:m+n;return mc('('+a+' × 10'+sup(m)+') × ('+b+' × 10'+sup(n)+') ditulis dalam notasi ilmiah c × 10 pangkat p dengan 1 ≤ c < 10. Nilai p adalah ...',p,'Koefisien '+a+' × '+b+' = '+a*b+(g?' (≥ 10, geser satu pangkat). ':' (sudah di antara 1 dan 10). ')+'Pangkat: '+m+' + '+n+(g?' + 1':'')+' = '+p+'.','PK')},
null],
kuadrat:[
function(){var p=rnd(1,6),q=rnd(p+1,9);return mc('Akar terbesar dari x² − '+(p+q)+'x + '+p*q+' = 0 adalah ...',q,'Faktorkan: (x − '+p+')(x − '+q+') = 0. Akarnya '+p+' dan '+q+'. Yang terbesar '+q+'.','PK')},
null,
function(){var h=rnd(2,6),m=rnd(1,9);return mc('Nilai minimum fungsi f(x) = x² − '+2*h+'x + '+(h*h+m)+' adalah ...',m,'Puncak di x = '+h+'. f('+h+') = '+h*h+' − '+2*h*h+' + '+(h*h+m)+' = '+m+'.','PK')}],
ptdk:[
function(){var a=rnd(2,7),b=rnd(1,6);return mc('Banyak bilangan bulat x yang memenuhi (x − '+a+')(x + '+b+') < 0 adalah ...',a+b-1,'Penyelesaiannya −'+b+' < x < '+a+'. Bilangan bulat yang memenuhi ada '+(a+b-1)+'.','PK')},
function(){var r1=rnd(1,5),r2=r1+rnd(2,7);return mc('Banyak bilangan bulat x yang memenuhi x² − '+(r1+r2)+'x + '+r1*r2+' ≤ 0 adalah ...',r2-r1+1,'Faktorkan: (x − '+r1+')(x − '+r2+') ≤ 0, sehingga '+r1+' ≤ x ≤ '+r2+'. Banyaknya '+(r2-r1+1)+'.','PK')},
function(){var a=rnd(1,6),b=rnd(1,6);return mc('Banyak bilangan bulat x yang memenuhi (x − '+a+')/(x + '+b+') ≤ 0 adalah ...',a+b,'Penyelesaiannya −'+b+' < x ≤ '+a+' (x = −'+b+' tidak boleh karena penyebut nol). Banyaknya '+(a+b)+'.','PK')}],
komposisi:[
function(){var a=rnd(2,5),b=rnd(1,9),c=rnd(1,5),k=rnd(1,6);return mc('Jika f(x) = '+a+'x + '+b+' dan g(x) = x + '+c+', maka (f ∘ g)('+k+') adalah ...',a*(k+c)+b,'g('+k+') = '+(k+c)+'. f('+(k+c)+') = '+a+' × '+(k+c)+' + '+b+' = '+(a*(k+c)+b)+'.','PK')},
function(){var a=rnd(2,5),b=rnd(1,9),x=rnd(2,9);return mc('Jika f(x) = '+a+'x + '+b+', maka f⁻¹('+(a*x+b)+') adalah ...',x,'Cari x dengan '+a+'x + '+b+' = '+(a*x+b)+': '+a+'x = '+a*x+', sehingga x = '+x+'.','PK')},
function(){var a=rnd(2,4),b=rnd(1,5),c=rnd(1,4),k=rnd(1,4),w=a*k+b,v=w*w-c;return mc('Jika f(x) = '+a+'x + '+b+' dan g(x) = x² − '+c+', maka (g ∘ f)('+k+') adalah ...',v,'f('+k+') = '+w+'. g('+w+') = '+w*w+' − '+c+' = '+v+'.','PK')}],
garis:[
function(){var x1=rnd(0,4),dx=rnd(1,4),m=rnd(1,5),y1=rnd(0,9);return mc('Gradien garis yang melalui ('+x1+', '+y1+') dan ('+(x1+dx)+', '+(y1+m*dx)+') adalah ...',m,'m = ('+(y1+m*dx)+' − '+y1+') : ('+(x1+dx)+' − '+x1+') = '+m*dx+' : '+dx+' = '+m+'.','PK')},
function(){var a=rnd(2,6),b=rnd(2,6),y0=rnd(2,9);return mc('Garis '+a+'x + '+b+'y = '+b*y0+' memotong sumbu-y di titik dengan y = ...',y0,'Untuk x = 0: '+b+'y = '+b*y0+', sehingga y = '+y0+'.','PK')},
function(){var a=2*rnd(1,3),b=rnd(2,5),t=rnd(1,3),x0=b*t,y0=a*t,c=a*b*t;return mc('Garis '+a+'x + '+b+'y = '+c+' bersama kedua sumbu koordinat membentuk segitiga. Luas segitiga tersebut adalah ... satuan luas.',x0*y0/2,'Titik potong sumbu-x: '+x0+', sumbu-y: '+y0+'. Luas = ½ × '+x0+' × '+y0+' = '+x0*y0/2+'.','PK')}],
mutlak:[
function(){var p=rnd(2,9),q=rnd(1,p-1);return mc('Jumlah semua nilai x yang memenuhi |x − '+p+'| = '+q+' adalah ...',2*p,'x = '+(p+q)+' atau x = '+(p-q)+'. Jumlahnya '+2*p+'.','PK')},
function(){var p=rnd(-3,5),q=rnd(2,8),s=p<0?' + '+(-p):p>0?' − '+p:'';return mc('Banyak bilangan bulat x yang memenuhi |x'+s+'| < '+q+' adalah ...',2*q-1,'Jarak x dari '+p+' kurang dari '+q+', jadi '+(p-q)+' < x < '+(p+q)+'. Banyak bilangan bulatnya '+(2*q-1)+'.','PK')},
null],
logaritma:[
null,
function(){var n=rnd(3,6),z=pick([3,5,6,7]),i=rnd(1,n-1),X=z*Math.pow(2,i),Y=Math.pow(2,n-i);return mc('Nilai dari log₂ '+X+' + log₂ '+Y+' − log₂ '+z+' adalah ...',n,'Gabungkan: log₂ ('+X+' × '+Y+' : '+z+') = log₂ '+Math.pow(2,n)+' = '+n+'.','PK')},
function(){var i=pick([2,3]),B=Math.pow(2,i),j=rnd(1,6),k=i*rnd(1,3),r=j*k/i;return mc('Nilai dari log'+sb(B)+' '+Math.pow(2,j)+' × log₂ '+Math.pow(2,k)+' adalah ...',r,'log'+sb(B)+' '+Math.pow(2,j)+' = '+j+'/'+i+' dan log₂ '+Math.pow(2,k)+' = '+k+'. Hasil kali = '+j+'/'+i+' × '+k+' = '+r+'.','PK')}],
sudut:[
null,
null,
function(){var x=rnd(5,12),a=rnd(1,3),c=rnd(1,3),b=rnd(10,40),d=180-b-(a+c)*x;return mc('Dua garis sejajar dipotong sebuah garis lain. Dua sudut dalam sepihak besarnya ('+a+'x + '+b+')° dan ('+c+'x + '+d+')°. Nilai x adalah ...',x,'Sudut dalam sepihak berjumlah 180°: '+(a+c)+'x + '+(b+d)+' = 180, sehingga '+(a+c)+'x = '+(180-b-d)+' dan x = '+x+'.','PK')}],
ruang:[
function(){var p=rnd(4,12),l=rnd(3,9),t=rnd(2,8);return mc('Volume balok berukuran '+p+' cm × '+l+' cm × '+t+' cm adalah ... cm³.',p*l*t,'V = '+p+' × '+l+' × '+t+' = '+p*l*t+' cm³.','PK')},
null,
null],
transformasi:[
function(){var x=rnd(1,9),y=rnd(1,9),a=rnd(1,6),b=rnd(1,6);return mc('Titik ('+x+', '+y+') ditranslasi oleh ('+a+', '+b+'). Jumlah koordinat bayangannya adalah ...',x+y+a+b,'Bayangan = ('+(x+a)+', '+(y+b)+'). Jumlah koordinatnya '+(x+y+a+b)+'.','PK')},
function(){var x=rnd(5,12),y=rnd(1,4),a=rnd(1,6),b=rnd(1,6);return mc('Titik ('+x+', '+y+') dicerminkan terhadap sumbu-x, lalu ditranslasi oleh ('+a+', '+b+'). Jumlah koordinat bayangan akhir adalah ...',x+a-y+b,'Refleksi sumbu-x: ('+x+', −'+y+'). Translasi: ('+(x+a)+', '+(b-y)+'). Jumlahnya '+(x+a+b-y)+'.','PK')},
function(){var x=rnd(1,8),y=rnd(1,8),k=rnd(2,4);return mc('Titik ('+x+', '+y+') dirotasi 90° berlawanan arah jarum jam dengan pusat O, lalu didilatasi pusat O dengan faktor '+k+'. Nilai y′ − x′ pada bayangan akhir adalah ...',k*(x+y),'Rotasi: (−'+y+', '+x+'). Dilatasi: (−'+k*y+', '+k*x+'). y′ − x′ = '+k*x+' + '+k*y+' = '+k*(x+y)+'.','PK')}],
koordinat:[
function(){var t=pick([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]),k=rnd(1,2),x=rnd(0,5),y=rnd(0,5);return mc('Jarak titik ('+x+', '+y+') ke titik ('+(x+t[0]*k)+', '+(y+t[1]*k)+') adalah ...',t[2]*k,'Selisih absis '+t[0]*k+' dan selisih ordinat '+t[1]*k+'. Jarak = √('+t[0]*k*t[0]*k+' + '+t[1]*k*t[1]*k+') = '+t[2]*k+'.','PK')},
function(){var x1=rnd(1,8),y1=rnd(1,8),x2=x1+2*rnd(1,5),y2=y1+2*rnd(1,5);return mc('Titik tengah ruas garis yang menghubungkan ('+x1+', '+y1+') dan ('+x2+', '+y2+') memiliki jumlah koordinat ...',(x1+x2+y1+y2)/2,'Titik tengah = ('+(x1+x2)/2+', '+(y1+y2)/2+'). Jumlahnya '+(x1+x2+y1+y2)/2+'.','PK')},
function(){var x=rnd(0,4),y=rnd(0,4),a=2*rnd(2,4),b=rnd(2,7),c=rnd(1,a-1);return mc('Luas segitiga dengan titik sudut ('+x+', '+y+'), ('+(x+a)+', '+y+'), dan ('+(x+c)+', '+(y+b)+') adalah ... satuan luas.',a*b/2,'Alas dari ('+x+', '+y+') ke ('+(x+a)+', '+y+') sejajar sumbu-x dengan panjang '+a+'. Tinggi = selisih ordinat titik ketiga = '+b+'. Luas = ½ × '+a+' × '+b+' = '+a*b/2+'.','PK')}],
trigono:[
null,
null,
function(){var d=rnd(5,30),h=rnd(1,2);if(rnd(1,2)===1)return mc('Dari titik berjarak '+d+' m dari kaki menara, sudut elevasi puncak menara adalah 45° dan tinggi mata pengamat '+h+' m. Tinggi menara adalah ... m.',d+h,'tan 45° = 1, jadi tinggi di atas mata = '+d+' m. Tinggi menara = '+d+' + '+h+' = '+(d+h)+' m.','PK');return mc('Sebuah tangga bersandar pada dinding dan membentuk sudut 60° dengan tanah. Jarak kaki tangga ke dinding '+d+' m. Panjang tangga adalah ... m.',2*d,'cos 60° = 1/2 = '+d+' : panjang tangga, sehingga panjang tangga = 2 × '+d+' = '+2*d+' m.','PK')}]};
var rp=function(v){return 'Rp'+v.toLocaleString('id-ID')},der=function(v){return v+'°'};
Object.assign(PG,{
himpunan:[
function(){var i=rnd(3,9),a=i+rnd(5,20);return M(a+' siswa suka futsal dan '+i+' di antaranya juga suka basket. Yang hanya suka futsal ada ...',a-i,a+' − '+i+' = '+(a-i)+'.')},
function(){var i=rnd(3,9),x=rnd(8,15),y=rnd(8,15),n=rnd(2,9),T=i+x+y+n;return M('Dari '+T+' orang, '+(x+i)+' minum kopi, '+(y+i)+' minum teh, dan '+i+' keduanya. Yang tidak minum keduanya ada ...',n,T+' − ('+(x+i)+' + '+(y+i)+' − '+i+') = '+n+'.')},
function(){var i=rnd(3,9),x=rnd(8,15),y=rnd(8,15),n=rnd(2,9),T=i+x+y+n;return M('Dari '+T+' warga, '+(x+i)+' punya motor, '+(y+i)+' punya sepeda, dan '+n+' tidak punya keduanya. Yang punya keduanya ada ...',i,'Gabungan = '+(T-n)+'. Irisan = '+(x+i)+' + '+(y+i)+' − '+(T-n)+' = '+i+'.')}],
grafik:[
function(){var v=[rnd(2,9)*10,rnd(2,9)*10,rnd(2,9)*10],a=v[0]+v[1]+v[2];return M('Perhatikan diagram penjualan.'+batang(v)+'Total penjualan adalah ...',a,v.join(' + ')+' = '+a+'.')},
function(){var A=rnd(1,4)*20,k=[25,50,75][rnd(0,2)],v=[A,A*(100+k)/100,rnd(2,9)*10];return M('Perhatikan diagram.'+batang(v)+'Persentase kenaikan dari A ke B adalah ...',k,'('+v[1]+' − '+A+') : '+A+' × 100% = '+k+'%.',function(x){return x+'%'})},
null],
cacah:[
null,
null,
null],
fungsipm:[
null,
function(){var m=rnd(2,6)*1000,c=rnd(5,15)*1000;return M('Tagihan linear: 10 unit '+rp(c+10*m)+' dan 15 unit '+rp(c+15*m)+'. Tagihan 22 unit adalah ...',c+22*m,'Laju '+rp(m)+' per unit, biaya tetap '+rp(c)+'.',rp)},
function(){var h=rnd(8,20),c=rnd(10,50);return M('Keuntungan U(x) = −x² + '+2*h+'x − '+c+' (ribu rupiah). Keuntungan maksimum (ribu rupiah) adalah ...',h*h-c,'Maksimum di x = '+h+', U = '+(h*h-c)+'.')}],
skalapm:[
function(){var c=rnd(2,12),k=rnd(2,5);return M('Skala peta 1 : '+(k*100000).toLocaleString('id-ID')+'. Jarak '+c+' cm mewakili ... km.',c*k,c+' × '+k+' km = '+c*k+' km.')},
function(){var a=rnd(3,9),b=rnd(2,8);return M('Denah 1 : 100 menunjukkan ruang '+a+' cm × '+b+' cm. Luas aslinya ... m².',a*b,a+' m × '+b+' m.')},
function(){var c=rnd(3,12),k=rnd(2,5);return M('Pada peta 1 : '+(k*100000).toLocaleString('id-ID')+', jarak dua kota '+c+' cm. Dengan kecepatan 30 km/jam, waktu tempuhnya ... menit.',c*k*2,'Jarak '+c*k+' km. Waktu = '+c*k+'/30 × 60 = '+c*k*2+' menit.')}],
ruangpm:[
function(){var a=rnd(4,9),b=rnd(3,6),c=rnd(2,5);return M('Perhatikan bak berikut.'+gbr('Balok '+a*10+' kali '+b*10+' kali '+c*10+' cm','<path d="M40 50H150V115H40Z M40 50L75 22H185L150 50 M185 22V87L150 115"/>'+tx(75,135,a*10+' cm')+tx(172,115,b*10+' cm')+tx(0,88,c*10))+'Kapasitasnya ... liter.',a*b*c,a+' dm × '+b+' dm × '+c+' dm.')},
function(){var d=rnd(2,8)*5,t=rnd(8,30);return M('Wadah kosong '+d*t+' liter diisi '+d+' liter per menit. Penuh dalam ... menit.',t,d*t+' : '+d+' = '+t+'.')},
function(){var d=rnd(2,6)*5,t=rnd(8,24),V=d*t*4/3*3;return M('Tandon '+V+' liter sudah terisi seperempatnya. Diisi '+d+' liter per menit, penuh dalam ... menit.',V*3/4/d,'Kekurangan '+V*3/4+' liter, dibagi '+d+'.')}],
estimasipm:[
function(){var n=rnd(2,5),h=rnd(11,19)*1000;return M('Beli '+n+' barang @'+rp(h)+' dengan uang Rp100.000. Kembaliannya ...',100000-n*h,'100.000 − '+n*h+'.',rp)},
null,
null],
sudutpm:[
null,
function(){var b=rnd(20,80);return M('Segitiga sama kaki bersudut puncak '+(180-2*b)+'°. Besar sudut kakinya ...',b,'(180° − '+(180-2*b)+'°) : 2.',der)},
null]
});
PG.bilangan=[
function(){var x=pasangan(),a=x[2]*x[0],b=x[2]*x[1];return K('FPB dari '+a+' dan '+b+' adalah ...',x[2],'Faktor persekutuan terbesarnya '+x[2]+'.')},
function(){var x=pasangan(),a=x[2]*x[0],b=x[2]*x[1],v=a*x[1];return K('KPK dari '+a+' dan '+b+' adalah ...',v,'KPK = '+a+' × '+b+' : '+x[2]+' = '+v+'.')},
function(){var x=pasangan(),a=x[2]*x[0],b=x[2]*x[1];return K(a+' apel dan '+b+' jeruk dibagi rata ke kantong sebanyak-banyaknya. Banyak kantong adalah ...',x[2],'FPB dari '+a+' dan '+b+'.')}];
PG.prima[0]=function(){var n=rnd(10,150),v=n,pr=function(m){for(var d=2;d*d<=m;d++)if(m%d===0)return false;return true};do v++;while(!pr(v));return K('Bilangan prima terkecil yang lebih besar dari '+n+' adalah ...',v,'Uji pembagi prima sampai akarnya.')};
PG.prima[2]=function(){var a=rnd(1,5),b=rnd(1,4),c=rnd(1,3),n=Math.pow(2,a)*Math.pow(3,b)*Math.pow(5,c),v=(a+1)*(b+1)*(c+1);return K('Banyak faktor positif dari '+n+' adalah ...',v,'Pangkat primanya '+a+', '+b+', '+c+'.')};
PG.geometri[1]=function(){var t=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]][rnd(0,3)],k=rnd(1,9);return K('Segitiga siku-siku memiliki sisi tegak '+t[0]*k+' cm dan '+t[1]*k+' cm. Panjang sisi miringnya ... cm.',t[2]*k,'Teorema Pythagoras.')};
PG.geometri[2]=function(){var a=rnd(10,25),b=rnd(8,18),c=rnd(2,7);return K('Lahan persegi panjang '+a+' m × '+b+' m memuat kolam persegi bersisi '+c+' m. Luas lahan di luar kolam ... m².',a*b-c*c,a*b+' − '+c*c+'.')};
PG.notasi[2]=function(){var a=rnd(2,9),b=rnd(2,9);return K('Taksiran hasil '+(a*10-1)+' × '+(b*10+1)+' dengan membulatkan ke puluhan terdekat adalah ...',a*b*100,a*10+' × '+b*10+'.')};
PG.logaritma[0]=function(){var B=['²','³','⁵','⁷'],V=[2,3,5,7],i=rnd(0,3),j=rnd(0,3),n=rnd(2,4),m=rnd(2,4);return K('Nilai '+B[i]+'log '+Math.pow(V[i],n)+' + '+B[j]+'log '+Math.pow(V[j],m)+' adalah ...',n+m,n+' + '+m+'.')};
PG.sudut[0]=function(){var t=rnd(0,1)?180:90,x=rnd(11,79);return K('Pelengkap sudut '+x+'° agar jumlahnya '+t+'° adalah ...',t-x,t+' − '+x+'.','PK',function(v){return v+'°'})};
PG.sudut[1]=function(){var x=rnd(10,25),a=rnd(2,3),c=rnd(2,3),b=rnd(1,20),d=180-(a+c)*x-b;return K('Sudut ('+a+'x + '+b+')° dan ('+c+'x + '+d+')° saling berpelurus. Nilai x adalah ...',x,(a+c)+'x + '+(b+d)+' = 180.')};
PG.ruang[1]=function(){var a=rnd(6,15),b=rnd(4,10),c=rnd(2,9),v=2*(a*b+a*c+b*c);return K('Luas permukaan balok '+a+' cm × '+b+' cm × '+c+' cm adalah ... cm².',v,'2(pl + pt + lt).')};
PG.ruang[2]=function(){var r=7*rnd(1,3),t=rnd(5,25),v=22*r*r*t/7;return K('Volume tabung berjari-jari '+r+' cm dan tinggi '+t+' cm (π = 22/7) adalah ... cm³.',v,'πr²t.')};
PG.cacah[1]=function(){var a=rnd(4,10),d=rnd(3,9),v=a*(a-1)*d;return K('Kode terdiri atas 2 huruf berbeda dari '+a+' huruf, diikuti 1 angka dari '+d+' angka. Banyak kode adalah ...',v,a+' × '+(a-1)+' × '+d+'.','PM')};
PG.fungsipm[0]=function(){var c=rnd(5,15),m=rnd(2,7),x=rnd(3,20),v=(c+m*x)*1000;return K('Tarif ojek Rp'+c+'.000 ditambah Rp'+m+'.000 per km. Tarif untuk '+x+' km adalah ...',v,c+'.000 + '+x+' × '+m+'.000.','PM',rp)};
PG.sudutpm[0]=function(){return jam([0,20,40])};
PG.sudutpm[2]=function(){return jam([10,30,50])};
PG.persen[0]=function(){var P=[5,10,15,20,25,30,40,60,75],a=P[rnd(0,8)],n=rnd(2,60)*20;return K('Nilai dari '+a+'% × '+n+' adalah ...',a*n/100,a+'/100 × '+n+'.')};
PG.persen[2]=function(){var P=[10,20,30,40],a=P[rnd(0,3)],b=P[rnd(0,3)],h=rnd(2,40)*10000,v=h*(100+a)*(100-b)/10000;return K('Harga Rp'+h.toLocaleString('id-ID')+' dinaikkan '+a+'% lalu didiskon '+b+'%. Harga akhirnya ...',v,'Kalikan dengan '+(100+a)+'% lalu '+(100-b)+'%.','PK',rp)};
PG.pangkat[0]=function(){var a=rnd(2,5),e=rnd(2,4),n=rnd(2,5),c=rnd(1,20),v=Math.pow(a,e)+c;return K('Nilai '+a+'^'+(e+n)+' : '+a+'^'+n+' + '+c+' adalah ...',v,a+'^'+e+' + '+c+'.')};
var TRI=[[3,4,5],[5,12,13],[8,15,17],[7,24,25]];
PG.trigono[0]=function(){var t=TRI[rnd(0,3)],k=rnd(1,12),i=rnd(0,1);return K('Sudut lancip θ memiliki '+(i?'cos':'sin')+' θ = '+t[i]+'/'+t[2]+'. Jika sisi miring '+t[2]*k+' cm, panjang sisi '+(i?'samping':'depan')+' θ adalah ... cm.',t[i]*k,t[i]+'/'+t[2]+' × '+t[2]*k+'.')};
PG.trigono[1]=function(){var L=rnd(2,40)*2,i=rnd(0,1);return K('Tangga '+L+' dm membentuk sudut '+(i?60:30)+'° dengan lantai. '+(i?'Jarak kaki tangga ke dinding':'Tinggi ujung tangga')+' adalah ... dm.',L/2,L+' × '+(i?'cos 60°':'sin 30°')+' = '+L/2+'.')};
PG.mutlak[2]=function(){var a=rnd(2,6),m=rnd(1,12),c=rnd(1,30);return K('Jumlah semua nilai x yang memenuhi |'+a+'x − '+a*m+'| = '+c+' adalah ...',2*m,'Kedua penyelesaian simetris terhadap '+m+'.')};
PG.estimasipm[1]=function(){var P=[10,20,25,30,40,50],a=P[rnd(0,5)],b=[10,20][rnd(0,1)],h=rnd(2,40)*20000,v=h*(100-a)*(100-b)/10000;return K('Harga Rp'+h.toLocaleString('id-ID')+' didiskon '+a+'%, lalu didiskon lagi '+b+'%. Harga akhirnya ...',v,'Kalikan sisa persennya berurutan.','PM',rp)};
PG.estimasipm[2]=function(){var a=rnd(2,20),r=rnd(2,3),n=rnd(3,5),v=a*Math.pow(r,n);return K('Mula-mula ada '+a+' sel dan tiap jam jumlahnya menjadi '+r+' kali. Setelah '+n+' jam ada ...',v,a+' × '+r+'^'+n+'.','PM')};
PG.cacah[0]=function(){var a=rnd(3,15),b=rnd(3,15);return K('Ada '+a+' jenis makanan dan '+b+' jenis minuman. Banyak paket satu makanan dan satu minuman adalah ...',a*b,a+' × '+b+'.','PM')};
PG.cacah[2]=function(){var n=rnd(4,12),m=rnd(3,12),v=n*(n-1)/2*m;return K('Tim terdiri atas 2 putra dari '+n+' calon dan 1 putri dari '+m+' calon. Banyak tim adalah ...',v,'C('+n+',2) × '+m+'.','PM')};
PG.aljabar[2]=function(){var y=rnd(1,12),x=y+rnd(1,12);return K('Diketahui x + y = '+(x+y)+' dan x − y = '+(x-y)+'. Nilai xy adalah ...',x*y,'x = '+x+' dan y = '+y+'.')};
PG.kuadrat[1]=function(){var a=rnd(1,12),b=rnd(1,12);return K('Akar-akar x² − '+(a+b)+'x + '+a*b+' = 0 adalah p dan q. Nilai p² + q² adalah ...',a*a+b*b,'(p + q)² − 2pq.')};
PG.grafik[2]=function(){var a=rnd(2,15)*10,b=rnd(2,15)*10,t=a*2000+b*3000,h=t*9/10;return K('<table border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Barang</th><th>Jumlah</th><th>Harga satuan</th></tr><tr><td>Pensil</td><td>'+a+'</td><td>Rp2.000</td></tr><tr><td>Buku</td><td>'+b+'</td><td>Rp3.000</td></tr></table>Seluruh pembelian mendapat diskon 10%. Jumlah yang dibayar adalah ...',h,'Total '+rp(t)+' × 90%.','PM',rp)};
Object.keys(PG).forEach(function(id){PG[id]=PG[id].map(function(f){return function(){var q=f();q.t=id;return q}})});
var JENIS={p:'Pilihan ganda',m:'PG kompleks (MCMA)',k:'PG kompleks kategori',i:'Isian singkat'};
var dSub='PK',DM={
PK:[
{h:'Bilangan',i:[['Operasi hitung bilangan bulat, pecahan, dan desimal','operasi'],['Faktor, kelipatan, FPB, dan KPK','bilangan'],['Bilangan prima dan faktorisasi prima','prima'],['Bilangan berpangkat, bentuk akar, dan merasionalkan penyebut','pangkat'],['Perbandingan, skala, dan persentase','persen'],['Barisan dan deret aritmetika serta geometri','barisan'],['Notasi ilmiah, pembulatan, dan estimasi','notasi']]},
{h:'Aljabar dan Fungsi',i:[['Persamaan dan pertidaksamaan linear','aljabar'],['Sistem persamaan linear dua variabel','aljabar'],['Persamaan dan fungsi kuadrat (akar, diskriminan, titik puncak)','kuadrat'],['Pertidaksamaan kuadrat dan pecahan','ptdk'],['Fungsi: domain, range, dan grafik','komposisi'],['Fungsi komposisi dan fungsi invers','komposisi'],['Persamaan garis lurus dan gradien','garis'],['Nilai mutlak','mutlak'],['Eksponen dan logaritma dasar','logaritma']]},
{h:'Geometri',i:[['Garis dan sudut','sudut'],['Segitiga: keliling, luas, Pythagoras, kesebangunan','geometri'],['Segi empat dan lingkaran','geometri'],['Bangun ruang: volume dan luas permukaan','ruang'],['Transformasi: translasi, refleksi, rotasi, dilatasi','transformasi'],['Koordinat Cartesius dan jarak dua titik','koordinat'],['Trigonometri dasar (sudut istimewa)','trigono']]},
{h:'Statistika dan Peluang',i:[['Rata-rata, median, dan modus','data'],['Jangkauan, kuartil, dan simpangan','data'],['Penyajian data: tabel dan diagram','grafik'],['Aturan pencacahan: permutasi dan kombinasi','cacah'],['Peluang kejadian, kejadian saling lepas, dan peluang bersyarat','data']]}],
PM:[
{h:'Bilangan',i:[['Representasi bilangan, sifat urutan, dan operasi hitung','estimasipm'],['Himpunan: irisan, gabungan, dan diagram Venn','himpunan'],['Pola bilangan dan barisan dalam konteks','barisan'],['FPB dan KPK dalam soal cerita','bilangan'],['Bilangan berpangkat dan estimasi hasil','estimasipm']]},
{h:'Aljabar dan Fungsi',i:[['Bentuk aljabar dan manipulasinya','aljabar'],['Aritmetika sosial: untung rugi, diskon, bunga, pajak','persen'],['Perbandingan dan rasio: senilai, berbalik nilai, skala','persen'],['Persamaan garis lurus: gradien dan grafik','fungsipm'],['Fungsi (linear dan kuadrat) dalam situasi nyata','fungsipm'],['Persamaan, pertidaksamaan, dan sistem persamaan linear dalam konteks','model']]},
{h:'Pengukuran dan Geometri',i:[['Garis dan sudut','sudutpm'],['Bangun datar: keliling dan luas (denah, ubin, lahan)','geometri'],['Bangun ruang: volume, luas permukaan, kapasitas','ruangpm'],['Jarak dan ukuran pada peta atau denah','skalapm']]},
{h:'Data dan Ketidakpastian',i:[['Statistika deskriptif: mean, median, modus, kuartil','data'],['Membaca tabel dan grafik (batang, garis, lingkaran)','grafik'],['Aturan pencacahan','cacah'],['Teori peluang','data']]}]};
TOP.forEach(function(t){t.soal.forEach(function(q){q.t=t.id})});
var AREA=[['Bilangan',['bilangan','operasi','prima','pangkat','notasi','estimasipm']],['Aljabar dan fungsi',['aljabar','kuadrat','ptdk','komposisi','garis','mutlak','logaritma','fungsipm']],['Geometri dan pengukuran',['geometri','sudut','ruang','transformasi','koordinat','trigono','skalapm','ruangpm','sudutpm']],['Data dan peluang',['data','grafik','cacah','himpunan']],['Perbandingan, model, dan pola',['persen','model','barisan']]];
var ST={};
try{ST=JSON.parse(localStorage.getItem('pkpm-topik')||'{}')||{}}catch(e){}
var yakinHapus=false;
var cari='';
var NALAR={"model": {"q": "Toko A mencetak Rp500 per lembar. Toko B mengenakan biaya awal Rp20.000 ditambah Rp300 per lembar. Banyak lembar paling sedikit agar Toko B lebih murah adalah ...", "o": ["40", "67", "100", "101", "201"], "k": 3, "p": "20.000 + 300n < 500n memberi n > 100, jadi paling sedikit 101. Pada 100 lembar harganya sama."}, "data": {"q": "Rata-rata 4 ulangan Sinta 78. Ia ingin rata-rata 5 ulangan paling rendah 80. Nilai ulangan kelima paling rendah adalah ...", "o": ["80", "82", "86", "88", "90"], "k": 3, "p": "Total minimal 400, sudah 312, kurang 88."}, "grafik": {"q": "Penjualan Januari 200, Februari 250, Maret 300. Andi menyimpulkan persentase kenaikannya sama tiap bulan. Penilaian yang tepat adalah ...", "o": ["Benar, karena selisihnya sama", "Benar, keduanya naik 25%", "Salah, naik 25% lalu 20%", "Salah, naik 20% lalu 25%", "Tidak dapat dihitung"], "k": 2, "p": "50/200 = 25% dan 50/250 = 20%. Selisih sama tidak berarti persentase sama."}, "ruangpm": {"q": "Tandon 1.000 liter sudah berisi 400 liter. Keran mengisi 25 liter per menit, tetapi ada kebocoran 5 liter per menit. Tandon penuh setelah ... menit.", "o": ["20", "24", "30", "40", "50"], "k": 2, "p": "Pertambahan bersih 20 liter per menit. 600 : 20 = 30."}, "fungsipm": {"q": "Pada harga Rp20.000 terjual 300 tiket. Setiap harga naik Rp1.000, tiket terjual berkurang 10. Harga dengan pendapatan terbesar adalah ...", "o": ["Rp20.000", "Rp22.000", "Rp25.000", "Rp30.000", "Rp35.000"], "k": 2, "p": "R = (20.000 + 1.000x)(300 − 10x) bernilai nol di x = −20 dan 30, sehingga puncaknya di x = 5."}, "himpunan": {"q": "Dari 100 siswa, 70 mengikuti les matematika dan 55 les bahasa Inggris. Banyak siswa yang mengikuti keduanya paling sedikit adalah ...", "o": ["15", "25", "30", "45", "55"], "k": 1, "p": "Irisan paling kecil terjadi saat semua siswa ikut minimal satu les: 70 + 55 − 100 = 25."}};
TOP.forEach(function(t){var q=NALAR[t.id];if(q){q.t=t.id;t.soal.push(q)}});
var BS=[
['m','aljabar','Tentang persamaan x² − 5x + 6 = 0, pilih SEMUA pernyataan yang benar.',['Salah satu akarnya 2','Jumlah akarnya 5','Hasil kali akarnya −6','Kedua akarnya positif'],[1,1,0,1],'Akarnya 2 dan 3, hasil kalinya 6.'],
['m','data','Data: 4, 6, 6, 8, 11. Pilih SEMUA pernyataan yang benar.',['Rata-ratanya 7','Mediannya 6','Modusnya 8','Jangkauannya 7'],[1,1,0,1],'Jumlah 35, rata-rata 7; modus 6; jangkauan 11 − 4 = 7.'],
['m','estimasipm','Harga tas Rp200.000. Pilih SEMUA pernyataan yang benar.',['Diskon 30% membuat harganya Rp140.000','Diskon 20% lalu 10% membuat harganya Rp144.000','Diskon 20% lalu 10% sama dengan diskon 30%','Potongan Rp50.000 lebih murah daripada diskon 30%'],[1,1,0,0],'Potongan Rp50.000 menghasilkan Rp150.000.'],
['k','bilangan','Tentukan Benar atau Salah.',['91 adalah bilangan prima','KPK 6 dan 8 adalah 24','FPB 12 dan 18 adalah 3'],[0,1,0],'91 = 7 × 13; FPB 12 dan 18 adalah 6.'],
['k','model','Paket A: Rp50.000 + Rp1.000 per GB. Paket B: Rp20.000 + Rp2.500 per GB. Tentukan Benar atau Salah.',['Untuk 10 GB, paket B lebih murah','Untuk 20 GB, biaya keduanya sama','Untuk 30 GB, paket B lebih murah'],[1,1,0],'Pada 30 GB, A = 80.000 dan B = 95.000.'],
['k','geometri','Sebuah persegi bersisi 6 cm. Tentukan Benar atau Salah.',['Kelilingnya 24 cm','Luasnya 36 cm²','Jika sisinya digandakan, luasnya menjadi dua kali'],[1,1,0],'Luas menjadi empat kali.'],
['i','aljabar','Jika 3x − 7 = 11, nilai x adalah ...',null,6,'3x = 18.'],
['i','himpunan','Dari 40 siswa, 25 suka futsal, 20 suka basket, 8 suka keduanya. Banyak siswa yang tidak suka keduanya adalah ...',null,3,'40 − (25 + 20 − 8) = 3.'],
['i','skalapm','Skala peta 1 : 50.000. Jarak 8 cm di peta mewakili ... km.',null,4,'8 × 50.000 cm = 4 km.']];
var NB={m:'Pilihan ganda kompleks (MCMA)',k:'Pilihan ganda kompleks kategori',i:'Isian singkat'},bj='m';
