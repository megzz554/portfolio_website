// varibales to select elements
let humburger = document.querySelector(".humburger");
let links = document.querySelector(".links");
let bars = document.querySelector(".fa-bars");
let xmark = document.querySelector(".fa-xmark");

// add event listener to humburger
humburger.addEventListener("click", () => {
  links.classList.toggle("active");
  bars.classList.toggle("active");
  xmark.classList.toggle("active");
});

links.addEventListener("click", () => {
  links.classList.remove("active");
  bars.classList.toggle("active");
  xmark.classList.toggle("active");
});
