// ======================================
// MOBILE MENU TOGGLE
// ======================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ======================================
// CLOSE MENU WHEN LINK CLICKED
// ======================================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });

});

// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// ======================================
// TESTIMONIAL SLIDER
// ======================================

const testimonials =
document.querySelectorAll(".testimonial");

let currentSlide = 0;

function showTestimonial(index){

    testimonials.forEach((item)=>{
        item.classList.remove("active");
    });

    testimonials[index].classList.add("active");
}

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= testimonials.length){
        currentSlide = 0;
    }

    showTestimonial(currentSlide);

},4000);

// ======================================
// APPOINTMENT FORM
// ======================================

const bookingForm =
document.getElementById("bookingForm");

if(bookingForm){

bookingForm.addEventListener("submit",function(e){

    e.preventDefault();

    const message =
    document.getElementById("message");

    message.innerHTML =
    "✨ Appointment Booked Successfully! Our salon team will contact you shortly.";

    message.style.color = "#FFD700";

    setTimeout(()=>{

        message.innerHTML = "";

    },5000);

    bookingForm.reset();

});

}

// ======================================
// CONTACT FORM
// ======================================

const contactBtn =
document.querySelector(".contact-form button");

if(contactBtn){

contactBtn.addEventListener("click",function(){

alert(
"Thank you for contacting Luxury Glow Salon! We will get back to you soon."
);

});

}

// ======================================
// NAVBAR ACTIVE LINK
// ======================================

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop =
section.offsetTop - 150;

const sectionHeight =
section.clientHeight;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(
link.getAttribute("href")
=== "#" + current
){
link.classList.add("active");
}

});

});

// ======================================
// BACK TO TOP BUTTON
// ======================================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY > 500){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements =
document.querySelectorAll(
".service-card,.team-card,.gallery-item,.about-content,.about-image"
);

function revealOnScroll(){

revealElements.forEach(el=>{

const windowHeight =
window.innerHeight;

const revealTop =
el.getBoundingClientRect().top;

const revealPoint = 120;

if(revealTop < windowHeight - revealPoint){

el.style.opacity = "1";
el.style.transform = "translateY(0px)";

}else{

el.style.opacity = "0";
el.style.transform = "translateY(40px)";

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

// ======================================
// HERO BUTTON ANIMATION
// ======================================

const heroButtons =
document.querySelectorAll(
".btn-primary,.btn-secondary"
);

heroButtons.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transform =
"translateY(-4px)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.transform =
"translateY(0px)";

});

});

// ======================================
// GALLERY IMAGE HOVER EFFECT
// ======================================

const galleryImages =
document.querySelectorAll(".gallery-item img");

galleryImages.forEach(image=>{

image.addEventListener("mouseover",()=>{

image.style.filter =
"brightness(110%)";

});

image.addEventListener("mouseout",()=>{

image.style.filter =
"brightness(100%)";

});

});

// ======================================
// SERVICE CARD EFFECT
// ======================================

const cards =
document.querySelectorAll(".service-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform =
"translateY(-10px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform =
"translateY(0px)";

});

});

// ======================================
// LOADER EFFECT
// ======================================

window.addEventListener("load",()=>{

document.body.style.opacity = "0";

setTimeout(()=>{

document.body.style.transition =
"opacity 0.8s ease";

document.body.style.opacity = "1";

},100);

});

// ======================================
// CURRENT YEAR FOOTER
// ======================================

const footerText =
document.querySelector(".footer-bottom p");

if(footerText){

footerText.innerHTML =
`© ${new Date().getFullYear()} Luxury Glow Salon & Spa. All Rights Reserved.`;

}

// ======================================
// WELCOME MESSAGE
// ======================================

console.log(
"Welcome to Luxury Glow Salon & Spa Website"
);// TEAM POPUP

function showTeamInfo(name,description){

document.getElementById("teamName").innerHTML =
name;

document.getElementById("teamDescription").innerHTML =
description;

document.getElementById("teamPopup").style.display =
"flex";

}

function closePopup(){

document.getElementById("teamPopup").style.display =
"none";

}

// APPOINTMENT

function bookAppointment(){

const message =
document.getElementById("message");

message.innerHTML =
"✨ Appointment Booked Successfully!";

message.style.color =
"#FFD700";

setTimeout(()=>{

message.innerHTML="";

},4000);

}

// CONTACT FORM

function sendMessage(){

alert(
"Thank you for contacting Luxury Glow Salon. Our team will contact you soon."
);

}