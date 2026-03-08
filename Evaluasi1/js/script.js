function shout(){
alert("Hai, Selamat datang di Sistem Sederhana");
}

function tampilMenu(){

alert("Input jumlah pesanan agar dihitung otomatis");

document.getElementById("home").classList.add("hidden");
document.getElementById("menu").classList.remove("hidden");
}

function tampilCalculator(){

document.getElementById("home").classList.add("hidden");
document.getElementById("calculator").classList.remove("hidden");
}

function kembaliHome(){

document.getElementById("menu").classList.add("hidden");
document.getElementById("calculator").classList.add("hidden");
document.getElementById("home").classList.remove("hidden");
}

function hitungTotal(){

let bakso=document.getElementById("bakso").value*12000;
let soto=document.getElementById("soto").value*10000;
let mie=document.getElementById("mie").value*15000;

let total=bakso+soto+mie;

let diskon=0;

if(total>50000){
diskon=total*0.1;
}

let bayar=total-diskon;

document.getElementById("total").innerHTML=total;
document.getElementById("diskon").innerHTML=diskon;
document.getElementById("bayar").innerHTML=bayar;
}

function resetMenu(){

document.getElementById("bakso").value=0;
document.getElementById("soto").value=0;
document.getElementById("mie").value=0;

document.getElementById("total").innerHTML=0;
document.getElementById("diskon").innerHTML=0;
document.getElementById("bayar").innerHTML=0;
}

function hitungCalc(){

let a=document.getElementById("angka1").value;
let b=document.getElementById("angka2").value;
let op=document.getElementById("operator").value;

if(a=="" || b==""){
alert("Input tidak boleh kosong");
return;
}

a=parseFloat(a);
b=parseFloat(b);

let hasil;

if(op=="+") hasil=a+b;
if(op=="-") hasil=a-b;
if(op=="*") hasil=a*b;
if(op=="/") hasil=a/b;

document.getElementById("hasil").value=hasil;

}