/*====================================
        CODERWAA WEBSITE SCRIPT
        PART 3 - COMPLETE JS
=====================================*/


/*===============================
        MOBILE NAV MENU
================================*/

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");


if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if(navLinks.classList.contains("active")){

            icon.classList.remove("ri-menu-line");
            icon.classList.add("ri-close-line");

        }
        else{

            icon.classList.remove("ri-close-line");
            icon.classList.add("ri-menu-line");

        }

    });

}


/* Close mobile menu after clicking link */

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        if(menuBtn){

            const icon = menuBtn.querySelector("i");

            icon.classList.remove("ri-close-line");
            icon.classList.add("ri-menu-line");

        }

    });

});



/*===============================
        SCROLL PROGRESS BAR
================================*/


const progressBar = document.querySelector(".progress-bar");


window.addEventListener("scroll",()=>{


    let scrollTop =
    document.documentElement.scrollTop;


    let height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;


    let progress =
    (scrollTop / height) * 100;


    if(progressBar){

        progressBar.style.width =
        progress + "%";

    }


});



/*===============================
        HEADER SHADOW
================================*/


const header =
document.querySelector(".header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 10px 30px rgba(0,0,0,.08)";

    }

    else{

        header.style.boxShadow="none";

    }


});



/*===============================
        DARK MODE
================================*/


const themeBtn =
document.querySelector(".theme-btn");


if(themeBtn){


themeBtn.addEventListener("click",()=>{


    document.body.classList.toggle("dark");


    const icon =
    themeBtn.querySelector("i");


    if(document.body.classList.contains("dark")){


        icon.classList.remove("ri-moon-line");

        icon.classList.add("ri-sun-line");


        localStorage.setItem(
            "coderwaa-theme",
            "dark"
        );


    }


    else{


        icon.classList.remove("ri-sun-line");

        icon.classList.add("ri-moon-line");


        localStorage.setItem(
            "coderwaa-theme",
            "light"
        );


    }


});


}



/* Remember theme */

if(
localStorage.getItem("coderwaa-theme")
==="dark"
){


document.body.classList.add("dark");


if(themeBtn){

const icon =
themeBtn.querySelector("i");


icon.classList.remove("ri-moon-line");

icon.classList.add("ri-sun-line");


}

}




/*===============================
        SCROLL REVEAL ANIMATION
================================*/


const revealElements =
document.querySelectorAll(

".about-card,"+
".service-card,"+
".project-card,"+
".member,"+
".contact-form,"+
".fade-up,"+
".fade-left,"+
".fade-right"

);



const revealObserver =
new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}


});


},

{

threshold:.15

}


);



revealElements.forEach(element=>{


revealObserver.observe(element);


});




/*===============================
        COUNTER ANIMATION
================================*/


const counters =
document.querySelectorAll(".hero-stats h2");


let started=false;



function startCounter(){


if(started) return;


const section =
document.querySelector(".hero-stats");


if(!section) return;



const position =
section.getBoundingClientRect().top;



if(position <
window.innerHeight - 100){


started=true;


counters.forEach(counter=>{


let target =
parseInt(
counter.innerText
.replace("+","")
);


let count=0;


let speed =
target / 100;



let update = ()=>{


count += speed;


if(count < target){


counter.innerText =
Math.floor(count)+"+";


requestAnimationFrame(update);


}

else{


counter.innerText =
target+"+";


}


};


update();



});


}


}



window.addEventListener(
"scroll",
startCounter
);



/*===============================
        BACK TO TOP BUTTON
================================*/


const scrollBtn =
document.querySelector(".scroll-top");



window.addEventListener("scroll",()=>{


if(window.scrollY > 400){


scrollBtn.classList.add("active");


}

else{


scrollBtn.classList.remove("active");


}


});



if(scrollBtn){


scrollBtn.addEventListener("click",()=>{


window.scrollTo({

top:0,

behavior:"smooth"

});


});


}




/*===============================
        SMOOTH SCROLL
================================*/


document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{


anchor.addEventListener("click",function(e){


let target =
document.querySelector(
this.getAttribute("href")
);



if(target){


e.preventDefault();


target.scrollIntoView({

behavior:"smooth"

});


}



});


});




/*===============================
        FORM HANDLER
================================*/


const contactForm =
document.querySelector(".contact-form");


if(contactForm){


contactForm.addEventListener(
"submit",
(e)=>{


e.preventDefault();


let button =
contactForm.querySelector("button");


button.innerHTML =
"Message Sent ✓";


button.style.background =
"#16a34a";



setTimeout(()=>{


button.innerHTML =
"Send Message";


button.style.background =
"";


contactForm.reset();



},3000);



});


}



/*===============================
        ACTIVE NAV LINK
================================*/


const sections =
document.querySelectorAll("section");


const navItems =
document.querySelectorAll(
".nav-links a"
);



window.addEventListener(
"scroll",
()=>{


let current="";


sections.forEach(section=>{


let top =
window.scrollY;


let offset =
section.offsetTop - 150;


let height =
section.offsetHeight;


let id =
section.getAttribute("id");



if(
top >= offset &&
top < offset + height
){

current=id;

}


});



navItems.forEach(link=>{


link.style.color="";


if(
link.getAttribute("href")
===
"#"+current
){

link.style.color =
"#2563eb";

}


});


});




/*===============================
        PAGE LOADED EFFECT
================================*/


window.addEventListener(
"load",
()=>{


document.body.classList.add(
"loaded"
);


});