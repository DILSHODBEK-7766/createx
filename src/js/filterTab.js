

const filterBtns = document.querySelectorAll(".filterBtn");

const courseCards = document.querySelectorAll(".courseCard");


filterBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        filterBtns.forEach((unPress) =>{

            unPress.classList.remove("courseActive");

        });

        btn.classList.add("courseActive");

        const filterName = btn.dataset.filter;

        courseCards.forEach((card) => {
            
            const cardCategory = card.dataset.category;

            if (filterName === "all" || cardCategory === filterName) {

                card.classList.remove("hidden");

            } else {
                
                card.classList.add("hidden");

            }
        });

    });

});