import "./style.css";
import "./menu.css";
import "./contact.css"
import { MainPageRestaurant } from "./home.js";
import { PageMenu } from "./menu.js";
import { ContactPage } from "./contact.js"

(function ScreenController(){
    MainPageRestaurant();
    const homeButton = document.querySelector("#btn-Home");
    homeButton.addEventListener("click", ()=> {
        MainPageRestaurant();
    })

    const menuButton = document.querySelector("#btn-Menu");
    menuButton.addEventListener("click", () => {
        PageMenu();
    })

    const contactButton = document.querySelector("#btn-Cnt");
    contactButton.addEventListener("click", () => {
        ContactPage();
    })
})();