
const tabBtn = document.querySelectorAll(".tabBtn");

const tabContent = document.querySelectorAll(".tabContent");

tabBtn.forEach((btn) =>{

    btn.addEventListener("click", () =>{

        // BTN BILAN ISHLASH!!!

        tabBtn.forEach((notPrintedBtn) =>{
           
            notPrintedBtn.classList.remove("activeBtn");
            
        });

        btn.classList.add("activeBtn");
        // =========================================


        // TAB BILAN ISHLASH!!!
        tabContent.forEach((block) =>{

            block.classList.remove("activeBenefit");
            block.classList.add("passiveBenefit");

        });

        const tabName = btn.dataset.btn;

        const printedTab = document.getElementById(tabName);

        printedTab.classList.remove("passiveBenefit");
        printedTab.classList.add("activeBenefit");
        // ===============================================

    });

});