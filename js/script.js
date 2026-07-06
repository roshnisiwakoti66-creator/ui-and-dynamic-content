const input = document.getElementById("item");

const button = document.getElementById("addButton");

const list = document.getElementById("shoppingList");

const feedback = document.querySelector(".feedback");

function addItem() {

  if (input.value === "") {

    feedback.textContent = "Nothing entered!";

  } else {

    const li = document.createElement("li");

    li.textContent = input.value;

    list.appendChild(li);

    feedback.textContent = "";

    input.value = "";

    input.focus();

  }

}

button.addEventListener("click", addItem);
input.addEventListener("keypress", function (event) {

  if (event.key === "Enter") {

    addItem();

  }

});