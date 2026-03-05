const loggedInUser = JSON.parse(localStorage.getItem("currentuser"));

const userInfo = localStorage.getItem(loggedInUser);

const parsedInfo = JSON.parse(userInfo);
if (!parsedInfo) {
  window.location.href = "../login.html";
}

const video = document.getElementById("webcam");
const canvas = document.getElementById("canvas");
const openBtn = document.getElementById("openBtn");
const captureBtn = document.getElementById("captureBtn");
const placeholder = document.getElementById("placeholder");
const status = document.getElementById("status");

// 1. Open Front Camera
openBtn.addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false,
    });
    video.srcObject = stream;

    placeholder.classList.add("hidden");
    openBtn.classList.add("hidden");
    captureBtn.classList.remove("hidden");
    status.innerText = "Camera active...";
  } catch (err) {
    console.error("Error accessing camera: ", err);
  }
});

captureBtn.addEventListener("click", () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  const context = canvas.getContext("2d");
  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  const imageData = canvas.toDataURL("image/png");

  try {
    status.innerText = "Picture saved. Redirecting...";

    //  Stop camera stream after capture
    const stream = video.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach((track) => track.stop());

    const now = new Date();
    const details = {
      id: Math.floor(Math.random() * 1000),
      date: now.toLocaleDateString(),
      time: now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      bio: imageData,
      ip: "182.162.1.10",
    };
    parsedInfo.log.unshift(details);

    localStorage.setItem(loggedInUser, JSON.stringify(parsedInfo));

    setTimeout(() => {
      window.location.href = "src/log.html";
    }, 2000);
  } catch (e) {
    console.log(e);

    status.innerText = "Storage full or error saving image.";
    status.classList.replace("text-emerald-400", "text-red-400");
  }
});
