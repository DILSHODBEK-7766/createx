

const prevArrow = document.getElementById("prevArrow");

const nextArrow = document.getElementById("nextArrow");

const studentOpinion = document.getElementById("studentOpinion");

const studentImg = document.getElementById("studentImg");

const studentName = document.getElementById("studentName");

const studentPosition = document.getElementById("studentPosition");

const testDot = document.querySelectorAll(".testDot");

const studentBlock = document.getElementById("studentBlock");


const elements = [

    {
        opinion: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi.",

        img: "./imgs/elanora.jpg",

        name: "Eleanor",

        position: "Course",
    },

    {
        opinion: "Ushbu xizmat biznesimiz samaradorligini ikki barobar oshirishga yordam berdi. Ayniqsa, vaqtni tejash va jarayonlarni avtomatlashtirish qismi biz uchun juda muhim edi. Professional yondashuv va natija kutganimizdan ham a'lo!",

        img: "./imgs/elanora.jpg",

        name: "Ali",

        position: "tadbirkor",
    },

    {
        opinion: "Texnik jihatdan mukammal ishlab chiqilgan yechim. Tizimning barqarorligi va har bir detalga bo'lgan e'tibor meni hayratda qoldirdi. Murakkab loyihalarni soddalashtirishda ushbu platforma tengsiz ekanligini isbotladi.",

        img: "./imgs/elanora.jpg",

        name: "Vali",

        position: "muhandis",
    },

    {
        opinion: "Hisob-kitoblar aniqligi va hisobotlarning tizimliligi ishimni ancha yengillashtirdi. Ma'lumotlar xavfsizligi va qonuniy talablarga to'liq javob berishi biz kabi mutaxassislar uchun eng asosiysi hisoblanadi.",

        img: "./imgs/elanora.jpg",

        name: "Halim",

        position: "Buxgalter",
    }

];

function infoTestimonial() {
    studentName.textContent = elements[currentIndex].name;
    studentOpinion.textContent = elements[currentIndex].opinion;
    studentPosition.textContent = elements[currentIndex].position;
    studentImg.src = elements[currentIndex].img;
}



let currentIndex = 0;

nextArrow.addEventListener("click", () =>{

    currentIndex++;

    if (currentIndex >= elements.length) {
        
        currentIndex = 0;

    }

    infoTestimonial();
    
});


prevArrow.addEventListener("click", () =>{

    currentIndex--;

    if (currentIndex < 0) {
        
        currentIndex = elements.length - 1;

    }

    infoTestimonial();
    
});

const testDots = document.querySelectorAll(".testDot"); // HTML dagi hamma dots

// DOTSLARNI BOSILISHI
testDots.forEach((dot) => {
    dot.addEventListener("click", () => {
        // Bosilgan chiziqchaning data-index raqamini olib, currentIndex ga tenglaymiz
        currentIndex = parseInt(dot.dataset.index); // parseInt yozuvni songa aylantiradi
        
        // Va asosiy funksiyani chaqiramiz (u hammasini yangilaydi)
        updateTestimonial();
    });
});