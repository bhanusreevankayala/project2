const menu = document.querySelector(".nav-menu");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

menuOpenButton.addEventListener("click", () => {
    menu.classList.add("active");
});

menuCloseButton.addEventListener("click", () => {
    menu.classList.remove("active");
});