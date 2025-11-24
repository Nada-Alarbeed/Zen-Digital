const $ = (name) => {
    return document.querySelector(name);
}
const $$ = (name) => {
    return document.querySelectorAll(name);
}
//الانتقال بالصفحات home&service
const page1Btn = $("#Home");
const page2Btn = $("#Services");
const page1 = $(".HomeSection");
const page2 = $(".ServicesSection");
let isLight=true;
page2.style.cssText = "display: none";
page1Btn.style.cssText = "background:#3a86ff; color:white";
page1Btn.addEventListener("click", () => {
    page1.style.cssText = "display: block";
    page2.style.cssText = "display: none";
    page1Btn.style.cssText="background:#3a86ff; color:white ";
    page2Btn.style.cssText = "";
    // if(!isLight) {
    //     page2Btn.style.cssText="color:white   ;"; 
    // } else {
    //     page2Btn.style.cssText = "color: black";
    // }
      
})

page2Btn.addEventListener("click", () => {
    page1.style.cssText = "display: none";
    page2.style.cssText = "display: block";
    page2Btn.style.cssText="background:#3a86ff; color:white ";
    page1Btn.style.cssText="";

    // if (!isLight) {
    //     page1Btn.style.cssText="color:white   ;";
    // } else {
    //     page1Btn.style.cssText="color:black;";
    // }
})

const body=$("body");
const header=$("header")
const menu = $("#menu"); 
const nav = $("#nav");
const logo=$("#logo");
const icon = $("#icon");
const mobileNav=$("#mobileNav");
const iconMood =$("#iconMood");
let isOpen = false;
const openIcon = `
<svg xmlns="http://www.w3.org/2000/svg" fill="#212529"
viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"
class="size-6  absolute top-5 right-5">
<path stroke-linecap="round" stroke-linejoin="round"
d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
</svg>
`;
const closeIcon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"
class="size-6 absolute top-5 right-5">
<path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2
256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3
0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8
0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8
0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/>
</svg>
`;
icon.innerHTML = openIcon;
//فتح واغلاق menu
menu.addEventListener("click", () => {
    if (!isOpen) {
        icon.innerHTML = closeIcon;
        mobileNav.classList.remove("hidden");
        nav.style.cssText = "display:none";
        logo.style.cssText = "display:none";
        iconMood.style.cssText = "display:none";
        isOpen = true;

    } else {
        icon.innerHTML = openIcon;
        mobileNav.classList.add("hidden");
        nav.style.cssText = "";
        logo.style.cssText = "";
        iconMood.style.cssText = "display:block";
        isOpen = false;
    }
});

//الانتقال بالصفحات لل menu(home&service)
const page1Btn2 = $("#Home2");
const page2Btn2 = $("#Services2");
page2.style.cssText = "display: none;";
page1Btn2.addEventListener("click", () => {
    page1.style.cssText = "display: block";
    page2.style.cssText = "display: none";
    iconMood.style.cssText = "display:block";
    mobileNav.classList.add("hidden");
    nav.style.cssText = "";
    logo.style.cssText = "";
    icon.innerHTML = openIcon;
    isOpen = false;
})

page2Btn2.addEventListener("click", () => {
    icon.innerHTML = openIcon;
     iconMood.style.cssText = "display:block";
    page1.style.cssText = "display: none";
    page2.style.cssText = "display: block";
      mobileNav.classList.add("hidden");
    nav.style.cssText = "";
    logo.style.cssText = "";
    isOpen = false;

})

//الثيم
const theme =$("#theme");
const footer =$("footer");
const cardGray =$$(".cardGray");
const cards =$$(".card");
const textMDark =$$(".textMDark");
const par =$$("p");
const moon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="size-6 cursor-pointer">
          <path fill="#000000"
            d="M320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576C388.8 576 451.3 548.8 497.3 504.6C504.6 497.6 506.7 486.7 502.6 477.5C498.5 468.3 488.9 462.6 478.8 463.4C473.9 463.8 469 464 464 464C362.4 464 280 381.6 280 280C280 207.9 321.5 145.4 382.1 115.2C391.2 110.7 396.4 100.9 395.2 90.8C394 80.7 386.6 72.5 376.7 70.3C358.4 66.2 339.4 64 320 64z" />
        </svg>`;
const sun=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="size-6 cursor-pointer">
<path fill="#ffffff" d="M178.2-10.1c7.4-3.1 15.8-2.2 22.5 2.2l87.8 58.2 87.8-58.2c6.7-4.4 15.1-5.2 22.5-2.2S411.4-.5 413 7.3l20.9 103.2 103.2 20.9c7.8 1.6 14.4 7 17.4 14.3s2.2 15.8-2.2 22.5l-58.2 87.8 58.2 87.8c4.4 6.7 5.2 15.1 2.2 22.5s-9.6 12.8-17.4 14.3L433.8 401.4 413 504.7c-1.6 7.8-7 14.4-14.3 17.4s-15.8 2.2-22.5-2.2l-87.8-58.2-87.8 58.2c-6.7 4.4-15.1 5.2-22.5 2.2s-12.8-9.6-14.3-17.4L143 401.4 39.7 380.5c-7.8-1.6-14.4-7-17.4-14.3s-2.2-15.8 2.2-22.5L82.7 256 24.5 168.2c-4.4-6.7-5.2-15.1-2.2-22.5s9.6-12.8 17.4-14.3L143 110.6 163.9 7.3c1.6-7.8 7-14.4 14.3-17.4zM207.6 256a80.4 80.4 0 1 1 160.8 0 80.4 80.4 0 1 1 -160.8 0zm208.8 0a128.4 128.4 0 1 0 -256.8 0 128.4 128.4 0 1 0 256.8 0z"/>
</svg>`;
iconMood.innerHTML = moon;
function setLight() {
    // page1Btn.style.cssText="background:#3a86ff;color:white ; ";
    // page2Btn.style.cssText="color:black ; ";
    page1Btn2.style.cssText="color:black";
    page2Btn2.style.cssText="color:black";
    body.style.cssText = "background: #f8f9fa";
    header.style.cssText = "background: #ffffff";
    footer.style.cssText = "background: #212529";
    menu.style.cssText="color:black";
    cards.forEach(card => card.style.cssText = "background:white");
    textMDark.forEach(t => t.style.cssText = "color:black");
    par.forEach(p => p.style.cssText = "color:#6c757d");
    cardGray.forEach(cg => cg.style.cssText = "background:#e9ecef");
    iconMood.innerHTML = moon;
    isLight = true;
    localStorage.setItem("theme", "light");
}

function setDark() {
    // page1Btn.style.cssText="background:#3a86ff;color:white ; ";
    // page2Btn.style.cssText="color:white ; ";
    page1Btn2.style.cssText="color:white";
    page2Btn2.style.cssText="color:white";
    menu.style.cssText="color:white";
    body.style.cssText = "background: black";
    header.style.cssText = "background: #1e1e1e";
    footer.style.cssText = "background: #1e1e1e";
    cards.forEach(card => card.style.cssText = "background:#1e1e1e");
    textMDark.forEach(t => t.style.cssText = "color:white");
    par.forEach(p => p.style.cssText = "color:#94a3b8");
    cardGray.forEach(cg => cg.style.cssText = "background:#2d2d2d");
    iconMood.innerHTML = sun;
    isLight = false;
    localStorage.setItem("theme", "dark");
}

// theme: click => change colors => change active;

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    setDark();
} else {
    setLight();
}

theme.addEventListener("click", () => {
    if (isLight) {
        setDark();
    } else {
        setLight();
    }
});

const topBtn = $(".top-btn");
window.addEventListener("scroll", () => {
    if(window.scrollY > 300) {
        topBtn.classList.add("active")
    } else {
        topBtn.classList.remove("active")
    }
})

topBtn.addEventListener("click", () => {
    window.scrollTo(0, 0)
})

//الانتقال بالسلايد
const slides = $(".slides"); const dots = $(".dots");

const data= [
    {
        title:"Working With Zen Digital transformed our online Presence. Our website traffic increased by 200% in just three months!",
        person:"- Sarah Johnson, Marketing Director ",

    },
       {

        title:"The team delivered exactly what we needed on time and within budget. I would highly recommend their services.",
        person:"- Michael Chen, Startup Founder "

    },
    {
        title:"Their attention to detail and creative approach helped us stand out in a crowded market. Excellent work!",
        person:"- Emily Rodriguez, Business Owner ",

    }
    ];
     
    data.forEach((e,i)=>{
        const{title,person}=e;
        slides.innerHTML += `<div class=" h-120  flex flex-col justify-center items-center gap-12 rounded-xl slide ${i === 0? "active": ""}" data-index="${i}">
                 <h1 class="text-blue text-4xl font-bold">What Our Clients Say</h1>
                 <h3 class="text-gray2 text-[1.2rem]">Don't just take our word for it</h3>
                 <div class="text-center max-w-[65%] leading-normal ">
                 <p class="text-gray2 text-xl mb-7 italic  ">${title}</p>
                 <h3 class="text-blue text-[1.2rem] font-semibold">${person}</h3>
                 </div>`
                 
              dots.innerHTML += `<div class="  dot ${i === 0? "active": ""}" data-index="${i}">
              <div class="w-3 h-3 rounded-2xl   mt-8 bg-gray2"></div>
              
               </div>`
    })
    
const dotts = document.querySelectorAll(".dot");
const slidess = document.querySelectorAll(".slide");

dotts.forEach(dot => {
    dot.addEventListener("click", (e) => {
        const index = e.currentTarget.getAttribute("data-index");

        slidess.forEach(slide => slide.classList.remove("active"));
        dotts.forEach(dot => dot.classList.remove("active"));

        slidess[index].classList.add("active");
        dotts[index].classList.add("active");
    });
});

