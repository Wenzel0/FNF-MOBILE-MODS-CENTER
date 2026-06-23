const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closeBtn = document.querySelector(".closeBtn");

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
});

closeBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);

function closeMenu(){
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
}

/* LAYOUT TOGGLE */

const layoutToggle = document.getElementById("layoutToggle");
const contentWrapper = document.getElementById("contentWrapper");

let compactMode = false;

layoutToggle.addEventListener("click", () => {

    compactMode = !compactMode;

    contentWrapper.style.opacity = "0.85";

    setTimeout(() => {

        if(compactMode){

            contentWrapper.classList.add("compact");
            layoutToggle.textContent = "Normal Layout";

        }else{

            contentWrapper.classList.remove("compact");
            layoutToggle.textContent = "Compact Layout";

        }

        contentWrapper.style.opacity = "1";

    }, 150);

});