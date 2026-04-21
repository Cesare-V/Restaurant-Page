import "./style.css"
import table_dish from "./table_dish.jpg"


export function MainPageRestaurant() {
    const contentDiv = document.getElementById("content");
    contentDiv.textContent = "";

    const container = document.createElement("div");
    container.setAttribute("class", "main-container");
    contentDiv.appendChild(container);

    /* CREA TITOLO */
    const h1 = document.createElement("h1");
    h1.textContent = "Ristorante LoremIpsum";
    container.appendChild(h1);

    /* CREA CONTENITORE PER LE IMMAGINI */
    const dishesContainer = document.createElement("div");
    dishesContainer.setAttribute("class", "dishes");
    container.appendChild(dishesContainer);

    /* CREA DESCRIZIONE TESTO */
    const description = document.createElement("p");
    description.textContent = "Ristorante LoremIpsum, dove i piatti vengono serviti in latino";
    container.appendChild(description);

    /* CREA IMMAGINE */
    const images = Array(table_dish);
    images.forEach(element => {
        const img = document.createElement("img");
        img.src = element;
        dishesContainer.appendChild(img);
    });

    return container;

};