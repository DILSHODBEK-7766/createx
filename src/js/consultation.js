

const openConsultation = document.getElementById("openConsultation");

const closeConsultation = document.getElementById("closeConsultation");

const consultationTab = document.getElementById("consultationTab");

if (openConsultation && closeConsultation && consultationTab) {

    openConsultation.addEventListener("click", () =>{

        consultationTab.classList.remove("passiveCon");
        consultationTab.classList.add("activeCon");

    });

    closeConsultation.addEventListener("click", () =>{

        consultationTab.classList.remove("activeCon");
        consultationTab.classList.add("passiveCon");

    });

    document.addEventListener("keydown", (keyBoard) =>{

        if (keyBoard.key === "Escape") {
            
            consultationTab.classList.remove("activeCon");
            consultationTab.classList.add("passiveCon");

        }

    });

}