console.log("Portfolio Loaded Successfully");

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault();

const section=document.querySelector(this.getAttribute("href"));

section.scrollIntoView({

behavior:"smooth"

});

});

});

const cards=document.querySelectorAll(".card,.project-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="scale(1.05)";

card.style.transition=".3s";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1)";

});

});