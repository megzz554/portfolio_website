// contact Me JavaScript

//variables

let form = document.querySelector(".contact-info");
let username = document.querySelector("#UserName");
let email = document.querySelector("#email");
let phone = document.querySelector("#phone");
let message = document.querySelector("#message");

function showerror(input, message) {
  let contactinfo = input.parentElement;
  contactinfo.classList.add("error");
  let span = contactinfo.querySelector("span");
  span.innerText = message;
}
function showsuccess(input) {
  let contactinfo = input.parentElement;
  contactinfo.classList.remove("error");
}
form.addEventListener("submit", function (e) {
  isValid=true
  //username validation
  if (username.value.trim() == "") {
    showerror(username, "username is required");
    isValid=false
  } else {
    showsuccess(username);
  }

  //email validation
  if (email.value.trim() == "") {
    showerror(email, "email is required");
    isValid=false
  } else {
    showsuccess(email);
  }
  // phone validation

  if (phone.value.trim() == "") {
    showerror(phone, "phone is required");
    isValid=false
  } else if (phone.value.trim().length != 11) {
    showerror(phone, "phone must be 11 numbers");
    isValid=false
  }else {
    showsuccess(phone);
  }
  //message validation
  if (message.value.trim() == "") {
    showerror(message, "message is required");
    isValid=false
  } else {
    showsuccess(message);
  }
  if(isValid==false){
    e.preventDefault();
  }
});
