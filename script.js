function kontrolEt(){ 
    let  sayi=Number(document.getElementById("sayi").value)
    

    if (sayi%2===0){
        document.getElementById("sonuc").innerText= sayi+" Sayısı çift sayıdır✨"
    }
    else{
        document.getElementById("sonuc").innerText= sayi +" Sayısı tek sayıdır"

    }}
