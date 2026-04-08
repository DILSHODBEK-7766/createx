
// LOG IN / REGISTER BTN!!!
const openReg = document.getElementById("openReg");

// SIGN IN TAB!!!
const signInTab = document.getElementById("signInTab");

const closeIn = document.getElementById("closeIn");

const openUp = document.querySelectorAll(".openUp");

const openIn = document.querySelector(".openIn");

const checkIn = document.getElementById("checkIn");

const inCheck = document.querySelector(".inCheck");



// SIGN UP TAB!!!
const signUpTab = document.getElementById("signUpTab");

const closeUp = document.getElementById("closeUp");

const checkUp = document.getElementById("checkUp");

const upCheck = document.querySelector(".upCheck");



// SIGN IN ACTION!!!
openReg.addEventListener("click", () =>{
    signInTab.classList.remove("passiveReg");
    signInTab.classList.add("activeReg");
});

closeIn.addEventListener("click", () =>{
    signInTab.classList.remove("activeReg");
    signInTab.classList.add("passiveReg");
});

document.addEventListener("keydown", (board) =>{

    if (board.key === "Escape") {
        signInTab.classList.remove("activeReg");
        signInTab.classList.add("passiveReg");
    }

});

openIn.addEventListener("click", () =>{
    signUpTab.classList.remove("activeReg");
    signUpTab.classList.add("passiveReg");
    signInTab.classList.remove("passiveReg");
    signInTab.classList.add("activeReg");
});

checkIn.addEventListener("click", () =>{

    inCheck.classList.toggle("activeCheck");

});


// SIGN UP ACTION!!!
openUp.forEach((open) =>{

    open.addEventListener("click", () =>{
        signInTab.classList.remove("activeReg");
        signInTab.classList.add("passiveReg");
        signUpTab.classList.remove("passiveReg");
        signUpTab.classList.add("activeReg");
    });

});

closeUp.addEventListener("click", ()=>{

    signUpTab.classList.remove("activeReg");
    signUpTab.classList.add("passiveReg");

});

document.addEventListener("keydown", (signKey) =>{

    if (signKey.key === "Escape") {
        
        signUpTab.classList.remove("activeReg");
        signUpTab.classList.add("passiveReg");

    }

});

checkUp.addEventListener("click", () =>{

    upCheck.classList.toggle("activeCheck");

});


const eyeBtn = document.querySelectorAll(".eyeBtn");

eyeBtn.forEach((eyes) =>{

    eyes.addEventListener("click", () =>{

        const input = eyes.previousElementSibling;

        if (input.type === "password") {
            input.type = "text"; // ko'rsat paroli diyomman!!!
            eyes.classList.remove("fa-eye");
            eyes.classList.add("fa-eye-slash");
        } else{
            input.type = "password"; // bo'masa qolsin suka joyida!!!
            eyes.classList.remove("fa-eye-slash");
            eyes.classList.add("fa-eye");
        }

    })

});