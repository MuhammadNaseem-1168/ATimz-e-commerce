const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));

const userInfo = localStorage.getItem(loggedInUser);

const parsedInfo = JSON.parse(userInfo);

if (parsedInfo) {
  window.location.href = "../src/shop.html";
}
const registerBtn = document.getElementById("registerform");

registerBtn.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const checkEmail = localStorage.getItem(email);

  if (checkEmail) {
    alert("Email Already Exist.!");
  } else {
    if (password !== confirmPassword) {
      alert("password do not match !");
      return;
    }

    if (password.length < 8) {
      alert("Password should be atleast 8 digit/ character long ");
      return;
    }

    const user = {
      name: name,
      email: email,
      username: username,
      password: password,
      log: [],
      profile: "",
      card: "7110-5034-6292-5878",
      expiry: "01/01/30",
      cvv: generateRandomCvv(),
      balance: generateRandomAmount(),
      transaction: [],
    };
    localStorage.setItem(email, JSON.stringify(user));
    alert("Registration successful! please login.");
    window.location.href = "login.html";
  }
});

function generateRandomCvv() {
  const mincvv = 100;
  const randomCvv = Math.floor(mincvv + Math.random() * 900);
  return randomCvv;
}

function generateRandomAmount() {
  const max = 9999;
  const randomAmount = Math.floor(Math.random() * max + 1);
  return randomAmount;
}
