export function ContactPage(){
    const content = document.getElementById("content");
    content.textContent = "";

    const container = document.createElement("div");
    container.setAttribute("class", "about-container");

    const adressDiv = document.createElement("div");

    const adressHeader = document.createElement("p");
    adressHeader.setAttribute("class", "adress");
    adressHeader.textContent = "Indirizzo:";

    const adress = document.createElement("p");
    adress.textContent = "Via Giovanni Spilungone, 55, BustoArstizio"

    const workingHoursDiv = document.createElement("div");
    
    const workingHoursHeader = document.createElement("p");
    workingHoursHeader.textContent = "Orari di lavoro:";
    workingHoursHeader.setAttribute("class", "working-hours");

    const uList = document.createElement("ul");

    const listEl1 = document.createElement("li");
    listEl1.textContent = "dal Lunedì al Venerdì - 09:00 - 18:00";

    const listEl2 = document.createElement("li");
    listEl2.textContent = "Sabato - 09:00 - 12:00";

    const listEl3 = document.createElement("li");
    listEl3.textContent = "Domenica: Chiuso";

    uList.append(listEl1, listEl2, listEl3);
    workingHoursDiv.append(workingHoursHeader, uList);
    adressDiv.append(adressHeader, adress);
    container.append(adressDiv, workingHoursDiv);
    content.append(container);
}