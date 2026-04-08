

const barBtn = document.getElementById("barBtn");

const barMenu = document.getElementById("barMenu");

if (barBtn && barMenu) {
    
    barBtn.addEventListener("click", () =>{

        barMenu.classList.toggle("activeMenu");

    });

};