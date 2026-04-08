const openReel = document.getElementById("openReel");
const closeReel = document.getElementById("closeReel");
const reelModal = document.getElementById("reelModal");
const reelVideo = document.getElementById("reelVideo");

const videoSrc = "";


if (openReel && closeReel && reelModal && reelVideo) {

    const videoSrc = reelVideo.src;
    
    openReel.addEventListener("click", () =>{

        reelModal.classList.remove("passiveModal"); 
        reelModal.classList.add("activeModal");

        reelVideo.src  = videoSrc;

    });

    closeReel.addEventListener("click", () =>{

        reelModal.classList.remove("activeModal");
        reelModal.classList.add("passiveModal");

        reelVideo.src = "";

    });

    reelModal.addEventListener("click", () =>{

        reelModal.classList.remove("activeModal");
        reelModal.classList.add("passiveModal");

        reelVideo.src = "";

    });

    document.addEventListener("keydown", (keyboard) =>{

        if (keyboard.key === "Escape") {
            
            reelModal.classList.remove("activeModal");
            reelModal.classList.add("passiveModal");

            reelVideo.src = "";

        }

    });

}