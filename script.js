const wrapper = document.querySelector(".wrapper");
const summ = document.querySelector(".summa");
let summa = 0

function zakaz() {
    let taom = prompt("Taom nomi (yoki 'stop' dep yozing)");

    if (taom === "stop" || taom === null) {
        return false;
    }

    let narxi = +prompt("Taom narxi");
    summa += narxi

    const title = document.createElement("h2");
    const price = document.createElement("p");

    title.textContent = taom;
    price.textContent = `Narxi: ${narxi} so'm`;

    summ.textContent = `Umumiy: ${summa} so'm`;

    wrapper.appendChild(title);
    wrapper.appendChild(price);

    return true;
}

while (true) {
    let davomEt = zakaz();
    if (!davomEt) {
        alert("Buyurtma qabul qilish to'xtatildi.");
    }
}