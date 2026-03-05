const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));
const userInfo = localStorage.getItem(loggedInUser);

const parsedInfo = JSON.parse(userInfo);

if (!parsedInfo) {
  window.location.href = "../login.html";
}

const fileInput = document.querySelector("#real-file-input");
const profileImg = document.querySelectorAll(".profile-picture");
const imageBtn = document.getElementById("imageInput");
imageBtn.addEventListener("click", () => {
  console.log("clicked");

  fileInput.click();
});

// Only letters allowed
const namePattern = /^[A-Za-z]+$/;

fileInput.onchange = () => {
  const reader = new FileReader();

  reader.onload = () => {
    const base64Image = reader.result;

    // console.log(parsedInfo.name);

    parsedInfo.loggedInUser = base64Image;

    // Check if user is logged in
    if (!loggedInUser) {
      console.log("No user is logged in!");
      return;
    }

    parsedInfo.profile = base64Image;
    profileImg.forEach((profile) => {
      profile.src = base64Image;
    });
    localStorage.setItem(loggedInUser, JSON.stringify(parsedInfo));
    console.log(base64Image);
  };

  if (fileInput.files[0]) {
    reader.readAsDataURL(fileInput.files[0]);
  }
};

profileImg.forEach((profile) => {
  profile.src = parsedInfo.profile;
});

let emailInput = document.querySelector('input[placeholder="@gmail.com"]');

emailInput.value = parsedInfo.email;
emailInput.readOnly = true;

let customerName = document.getElementById("Account-name");
customerName.value = parsedInfo.name;

function saveAccountDetails() {
  //   parsedInfo.name = document.querySelector("#Account-name").value;

  const nameInput = document.querySelector("#Account-name").value.trim();
  const namePattern = /^[A-Za-z\s]+$/;

  if (!namePattern.test(nameInput)) {
    alert(" Numbers are not allowed!");
    return;
  }

  parsedInfo.name = nameInput;

  //   parsedInfo.email = document.querySelector(
  //     'input[placeholder="@gmail.com"]',
  //   ).value;
  parsedInfo.address = document.querySelector(
    'input[placeholder="address"]',
  ).value;
  parsedInfo.contact = document.querySelector(
    'input[placeholder="03000000000"]',
  ).value;

  if (document.getElementById("profile-picture").src);

  localStorage.setItem(loggedInUser, JSON.stringify(parsedInfo));
  alert("Details Saved Successfully!");
  console.log("Account details saved!", parsedInfo);
}
const saveBtn = document.getElementById("save-btn");
saveBtn.addEventListener("click", () => {
  saveAccountDetails();

  console.log("clicked");
});

// Card details///////////////////////////////////////////////////////////////////////////

const fixedCardDetails = {
  cardNumber: "7110-5034-6292-5878",
  expiryDate: "12/03/26",
};

function fillCardDetails() {
  document.querySelector('input[placeholder="7777-7852-7412-1225"]').value =
    fixedCardDetails.cardNumber;
  document.querySelector('input[placeholder="DD/MM/YY"]').value =
    fixedCardDetails.expiryDate;

  localStorage.getItem(loggedInUser, JSON.stringify(parsedInfo));
  console.log(parsedInfo.balance);
  console.log(parsedInfo.cvv);

  /////////////////////////////////////////////////////////////
  document.getElementById("current-payment").textContent =
    "$" + parsedInfo.balance;
  document.querySelector('input[placeholder="7777-7852-7412-1225"]').readOnly =
    true;
  document.querySelector('input[placeholder="DD/MM/YY"]').readOnly = true;
  document.getElementById("cvv-id").value = parsedInfo.cvv;

  console.log("Card details filled! Amount: $" + parsedInfo.balance);
}
fillCardDetails();

////////////////////////////////////////
// LOG OUT BTN
// /////////////////////////////////////////

const logOutBtn = document.getElementById("logout-btn");

logOutBtn.addEventListener("click", () => {
  localStorage.removeItem("currentuser");

  window.location.href = "../login.html";
  console.log("logout");
});
