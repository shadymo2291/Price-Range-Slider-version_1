let myRange = document.querySelector(`[type="range"]`);
let myPrice = document.querySelector(`.price`);
let silder = document.querySelector(".slider");

// to get the price from the localStorage:
// =============================

if (window.localStorage.getItem("Price", myPrice.value)) {
  myRange.value = window.localStorage.getItem("Price", myPrice.value);
  myPrice.value = window.localStorage.getItem("Price", myPrice.value);
}

myPrice.value = myRange.value;
silder.style.right = `${parseInt(100 - (myRange.value / myRange.max) * 100)}%`;

// set the price with the slider:
// =============================

myRange.addEventListener("input", function () {
  myPrice.value = myRange.value;
  silder.style.right = `${parseInt(
    100 - (myRange.value / myRange.max) * 100
  )}%`;
  window.localStorage.setItem("Price", myPrice.value); // set the price in the localStorage
});

// input the price in the input field:
// ===================================

myPrice.addEventListener("input", function () {
  if (myPrice.value <= 10000 && myPrice.value !== "") {
    myRange.value = myPrice.value;
    silder.style.right = `${parseInt(
      100 - (myRange.value / myRange.max) * 100
    )}%`;
    window.localStorage.setItem("Price", myPrice.value);
  }

  if (myPrice.value > 10000) {
    myRange.value = window.localStorage.getItem("Price", myPrice.value);
    myPrice.value = window.localStorage.getItem("Price", myPrice.value);
    silder.style.right = `${parseInt(
      100 - (myRange.value / myRange.max) * 100
    )}%`;
  }
});

// to reset the price to 50% if the input field is empty:
// ======================================================

myPrice.addEventListener("blur", function () {
  myMsg.style.opacity = 0;
  if (myPrice.value === "") {
    myRange.value = myPrice.value = 5000;
    silder.style.right = `${parseInt(
      100 - (myRange.value / myRange.max) * 100
    )}%`;
    window.localStorage.setItem("Price", myPrice.value);
  }
});

// Create Alert Message:
// =====================

let mainContainer = document.querySelector("main");

let myMsg = document.createElement("div");
myMsg.className = "note";
myMsg.innerHTML = "The Maximum Price is";

let msgSpan = document.createElement("span");
msgSpan.innerHTML = " 10000$";
myMsg.appendChild(msgSpan);

mainContainer.appendChild(myMsg);

myPrice.addEventListener("focus", function () {
  myMsg.style.opacity = 1;
});
