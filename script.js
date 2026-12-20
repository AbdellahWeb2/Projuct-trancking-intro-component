

const menuIcon = document.querySelector(".menu-icon");

const closeIcon = document.querySelector(".close-icon");

const nav = document.querySelector("nav");


menuIcon.addEventListener("click", function () {
    nav.style.display = "block";
    menuIcon.style.display = "none";
    closeIcon.style.display = "block";
});


closeIcon.addEventListener("click", function (){
    closeIcon.style.display = "none";
    nav.style.display = "none";
    menuIcon.style.display = "block";
 }); 


