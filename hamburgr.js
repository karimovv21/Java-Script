const btn_menu = document.querySelector("button");
const menu = document.querySelector(".menu");

function handleShowMenu(){
    menu.classList.toggle("active");
}

btn_menu.addEventListener("click", handleShowMenu);