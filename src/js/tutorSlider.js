// tutor parent!!!
const tutorParent = document.getElementById("tutorParent");
// tutor block!!!
const tutorChild = document.querySelectorAll(".tutorChild");
// next button!!!
const nextBtn = document.getElementById("nextBtn");
// previous button!!!
const prevBtn = document.getElementById("prevBtn");

let currentIndex = 0;

nextBtn.addEventListener("click", () =>{

    let childWidth = tutorChild[0].offsetWidth + 28;

    let maxParent = tutorParent.scrollWidth - tutorParent.parentElement.offsetWidth;

    if ((currentIndex * childWidth) + childWidth <= maxParent) {
        
        currentIndex++;

    } else {
        currentIndex = 0
    }

        tutorParent.style.transform = `translateX(-${currentIndex * childWidth}px)`;
});

prevBtn.addEventListener("click", () =>{

    if (currentIndex > 0) {
        
        let childWidth = tutorChild[0].offsetWidth + 28;

        currentIndex--;
        
        tutorParent.style.transform = `translateX(-${currentIndex * childWidth}px)`;
    }

});