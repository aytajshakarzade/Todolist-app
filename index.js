let app = document.getElementById("app");

let card = document.createElement("div");
card.classList.add("card");

let form = document.createElement("form");

let input = document.createElement("input");
input.placeholder = "Add your todo..";

let btnAdd = document.createElement("button");
btnAdd.textContent = "+";

let ul = document.createElement("ul");

form.append(input, btnAdd);
card.append(form, ul);
app.append(card);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let li = document.createElement("li");
    let p = document.createElement("p");
    let btnRemove = document.createElement("button");
    let btnDone = document.createElement("button");

    p.textContent = input.value;
    btnDone.innerHTML = '<i class="fa-solid fa-check" style="color: green;"></i>';
    btnRemove.innerHTML = '<i class="fa-solid fa-xmark" style="color: red;"></i>';

    li.append(p, btnDone, btnRemove);
    ul.append(li);
    btnRemove.onclick = () => li.remove();
    btnDone.onclick = () => {
        p.style.textDecoration = "line-through";
    };
    input.value = "";
});