let td = document.querySelectorAll('td');
let input = document.querySelector('#pass_input');

const save_password = "1234";

for (let i = 0; i < td.length; i++) {
    td[i].addEventListener('click', () => {
        if(td[i].textContent === "O'chirish"){
            input.value = '';
        }else if(td[i].textContent === "Kirish"){
            input_isNull();
        }
        else if(td[i].textContent === "Cancel"){

        }else {
            input.value = input.value + td[i].textContent;
        }


    });
}

function check_password(){
    if (save_password === input.value){
       window.location.href = '../html/atm.html'
    }else {
        alert("Password is incorrect")
    }
}

function input_isNull(){
    if (input.value !== ""){
        check_password();
    }else {
        alert("Please enter password")
    }
}

