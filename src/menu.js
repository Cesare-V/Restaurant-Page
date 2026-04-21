import "./menu.css"
import dishImage1 from "./Kebab.jpg"
import dishImage2 from "./Pizza.jpg"
import dishImage3 from "./spiedini.jpg"
import dishImage4 from "./anelli_cipolla.jpg"

export function PageMenu() {
    const items = [
        {
            name: "Kebab",
            img: dishImage1,
            details: "Il Kebab è un popolare street food mediorientale a base di carne (spesso agnello, pollo, manzo o tacchino) cotta su uno spiedo verticale rotante",
            portion: "250g",
            price: "15€",
        },

        {
            name: "Pizza",
            img: dishImage2,
            details: "La pizza è un prodotto culinario italiano a base di farina, acqua, lievito e sale, caratterizzato da un impasto morbido, digeribile e cotto in forno.",
            portion: "200g",
            price: "10€",
        },

        {
            name: "Spiedini",
            img: dishImage3,
            details: "Gli spiedini sono una pietanza versatile composta da pezzetti di carne, pesce, verdure o formaggio infilzati su stecchi di legno o metallo.",
            portion: "120g",
            price: "12€",
        },

        {
            name: "Anelli di Cipolla",
            img: dishImage4,
            details: "Gli anelli di cipolla (in inglese onion rings) sono un tipo di antipasto o di contorno diffuso comunemente negli Stati Uniti d'America, in Canada, Regno Unito, Irlanda, Australia, Nuova Zelanda, Sudafrica e in alcune parti dell'Asia e dell'Europa continentale.",
            portion: "100g",
            price: "6€",
        },

    ];

    const content = document.getElementById("content");
    content.textContent = "";
    
    const container = document.createElement("div");
    container.setAttribute("class", "menu-container");
    content.appendChild(container);

    items.forEach(element => {
        const menuItemDiv = document.createElement("div");
        menuItemDiv.setAttribute("class", "menu-item");
        container.appendChild(menuItemDiv);

        const itemName = document.createElement("p");
        itemName.setAttribute("class", "item-name");
        itemName.textContent = element.name;
        menuItemDiv.appendChild(itemName);

        const itemImage = document.createElement("img");
        itemImage.src = element.img;
        menuItemDiv.appendChild(itemImage);

        const itemDetailsDiv = document.createElement("div");
        itemDetailsDiv.setAttribute("class", "item-details");
        menuItemDiv.appendChild(itemDetailsDiv);

        const itemDescription = document.createElement("p");
        itemDescription.textContent = element.details;
        itemDetailsDiv.appendChild(itemDescription);

        const itemPortion = document.createElement("p");
        itemPortion.textContent = element.portion;
        itemDetailsDiv.appendChild(itemPortion);

        const itemPrice = document.createElement("p");
        itemPrice.textContent = element.price;
        itemDetailsDiv.appendChild(itemPrice);
    });
};