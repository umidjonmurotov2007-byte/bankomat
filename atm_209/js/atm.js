
let Balance = 1790000;
let readBalance = document.querySelector('#balance_id');

function showBalance() {
    readBalance.textContent = stepBalance();
}

function stepBalance(){

    let s = "";
    let x = Balance.toString();
    let k = 1;
    for (let i = x.length - 1; i >=0 ; i--) {

        if (k <= 3){
            s = x[i] + s;
        }else {
            k = 1;
            s = ' ' + s;
            s = x[i] + s;
        }
        k++;
    }

    return s;
}

showBalance();

let boxMenu = document.querySelector('.box');

let menu = boxMenu.querySelectorAll('.card');

menu.forEach(element => {
    element.addEventListener('click', ()=>{
        
        tanlovMenu(element.textContent);
    });

});

let summa = [100000, 150000, 200000, 300000, 400000, 500000];

function clearElement(){
    for (let i = 0; i < menu.length; i++) {
        menu[i].textContent = summa[i].toString();
    }
}

function tanlovMenu(str){

    switch (str){
        case '💸Naxt pul yechish':
            clearElement();
            tanlovSum();
            break;

        case "🔁Pul o'tkazma":
            pulOtqazma();
            break;

        case "🔐Parolni o'zgartirish":
            break;

        case "⚙️Sozlamalar":
            break;

       case "💳Yangi karta ochish":
    openModal();
    break;

        case "📥Depozit":
    depositPul();
    break;
    }

}


function  tanlovSum(){
    menu.forEach(element => {
        element.addEventListener('click', ()=>{
            pulYechish(element.textContent);
        });
    });
}
function pulYechish(sum){

    sum = Number(sum);

    if (Balance >= sum){
        Balance -= sum;
        alert(`Siz ${sum} yechib oldingiz`);
        showBalance();
    }else {
        alert("Mablag' yetarli emas!!!")
    }
}

function pulOtqazma(){

    let cardNumber = prompt("Qabul qiluvchi karta raqamini kiriting (16 ta):");

    
    if (!cardNumber || cardNumber.length !== 16 || isNaN(cardNumber)){
        alert("Karta raqami 16 ta raqam bo‘lishi shart!");
        return;
    }

    let summa = prompt("Qancha pul o'tkazmoqchisiz?");
    summa = Number(summa);

    if (!summa || summa <= 0){
        alert("Summani to‘g‘ri kiriting!");
        return;
    }

    if (Balance >= summa){
        Balance -= summa;
        alert(`Siz ${summa} so'mni ${cardNumber} kartaga o'tkazdingiz`);
        showBalance();
    }else {
        alert("Mablag' yetarli emas!!!");
    }
}


function yangiKarta(){

    let cardNumber = prompt("Karta raqamini kiriting (16 ta raqam):");
    
    if (!cardNumber || cardNumber.length !== 16 || isNaN(cardNumber)){
        alert("Karta raqami noto‘g‘ri!");
        return;
    }

    let expiry = prompt("Amal qilish muddati (MM/YY):");

    if (!expiry || !expiry.includes('/')){
        alert("Amal qilish muddati noto‘g‘ri!");
        return;
    }

    let card = {
        number: cardNumber,
        expiry: expiry
    };

    let cards = JSON.parse(localStorage.getItem("cards")) || [];

    cards.push(card);

    localStorage.setItem("cards", JSON.stringify(cards));

    alert("Karta muvaffaqiyatli qo‘shildi!");
}



function depositPul(){

    let summa = prompt("Qancha pul kiritmoqchisiz?");

    summa = Number(summa);

    if (!summa || summa <= 0){
        alert("Iltimos to'g'ri summa kiriting!");
        return;
    }

    Balance += summa;

    alert(`Siz ${summa} so'm kiritdingiz`);

    showBalance();
}


let modal = document.getElementById("cardModal");

function openModal(){
    modal.style.display = "flex";
}

function closeModal(){
    modal.style.display = "none";
}


function saveCard(){

    let number = document.getElementById("cardNumber").value;
    let expiry = document.getElementById("cardExpiry").value;

    if (number.length !== 16 || isNaN(number)){
        alert("Karta raqami noto‘g‘ri!");
        return;
    }

    if (!expiry.includes("/")){
        alert("Muddat noto‘g‘ri!");
        return;
    }

    let card = { number, expiry };

    let cards = JSON.parse(localStorage.getItem("cards")) || [];
    cards.push(card);
    localStorage.setItem("cards", JSON.stringify(cards));

    alert("Karta saqlandi!");

    closeModal();
}