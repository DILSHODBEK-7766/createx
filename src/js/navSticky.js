
const stickBar = document.getElementById("stickBar");

if(stickBar){
    
    window.addEventListener("scroll", () =>{

        if (window.scrollY > 100 && window.innerWidth > 1100) {
            
            stickBar.classList.add("sticky");

        } else{
         
            stickBar.classList.remove("sticky");
            
        }

    });

}