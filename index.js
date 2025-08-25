const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

const passwordLengthInput = document.getElementById("passwordLength")
const incrementBtn = document.getElementById("increment")
const decrementBtn = document.getElementById("decrement")

let password1Elm = document.getElementById("password1")
let password2Elm = document.getElementById("password2")

function generatePassword() {
    // Read the current input value, convert to integer, and clamp it.
    let length = parseInt(passwordLengthInput.value, 10);
    if (Number.isNaN(length)) length = 16; // fallback default
    length = Math.max(4, Math.min(32, length));

    let password1 = "";
    for (let i = 0; i < length; i++) {
        password1 += characters[Math.floor(Math.random() * characters.length)];
    }
    password1Elm.textContent = password1;

    let password2 = ""
    for (let i = 0; i < length; i++) {
        password2 += characters[Math.floor(Math.random() * characters.length)];
    }
    password2Elm.textContent = password2;
}

// helper to read, sanitize and clamp length
function readLength(){
    let length = parseInt(passwordLengthInput.value.replace(/[^0-9]/g, ''), 10);
    if (Number.isNaN(length)) length = 16;
    length = Math.max(4, Math.min(32, length));
    passwordLengthInput.value = length; // normalize displayed value
    return length;
}

// attach button handlers
if (incrementBtn && decrementBtn){
    incrementBtn.addEventListener('click', ()=>{
        let val = readLength();
        passwordLengthInput.value = Math.min(32, val + 1);
    });
    decrementBtn.addEventListener('click', ()=>{
        let val = readLength();
        passwordLengthInput.value = Math.max(4, val - 1);
    });
}

// sanitize on blur
passwordLengthInput.addEventListener('blur', ()=> readLength());
