const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));

const userInfo = localStorage.getItem(loggedInUser);

const parsedInfo = JSON.parse(userInfo);
if(parsedInfo){
  window.location.href ="../src/shop.html"
}

const loginForm = document.getElementById("loginform");
const email = document.getElementById("email");
const password = document.getElementById("password");
const passwordError = document.getElementById("passwordError");


loginForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const user = localStorage.getItem(email.value);
  const parsedUser = JSON.parse(user);
  console.log(parsedUser);
  if (parsedUser) {
    if (parsedUser.email == email.value) {
      if (parsedUser.password == password.value) {
        localStorage.setItem("currentuser", JSON.stringify(parsedUser.email));
        window.location.href = "biomatric.html";
      } else {
        passwordError.textContent = "Incorrect password";
        // alert("incorrect password");
      }
    } else {
      alert("user not found");
    }
  } else {
    alert("user not found");
  }
});
