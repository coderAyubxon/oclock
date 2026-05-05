let timeNow = () => {
  const now = new Date();
  let hr = now.getHours();
  let min = now.getMinutes();
  let sec = now.getSeconds();
  let pm = document.querySelector(".pm");
  let year = now.getFullYear();
  let day = now.getDate();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let month = months[now.getMonth()];

  document.querySelector(".year").textContent = year;
  document.querySelector(".day").textContent = day;
  document.querySelector(".month").textContent = month;

  if (sec < 10) {
    document.querySelector(".second").textContent = "0" + sec;
  } else {
    document.querySelector(".second").textContent = sec;
  }

  if (min < 10) {
    document.querySelector(".minute").textContent = "0" + min;
  } else {
    document.querySelector(".minute").textContent = min;
  }

  if (hr < 10) {
    document.querySelector(".hour").textContent = "0" + hr;
  } else {
    document.querySelector(".hour").textContent = hr;
  }

  if (hr > 12) {
    pm.textContent = "PM";
  } else {
    pm.textContent = "AM";
  }
};

setInterval(() => {
  timeNow();
}, 1000);

const darkModeBtn = document.querySelector(".mode-switch");
const BodyEl = document.querySelector("body");

darkModeBtn.addEventListener("click", () => {
  BodyEl.classList.toggle("dark");
});
