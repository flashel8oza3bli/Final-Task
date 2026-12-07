const colors = ["#eef4f8", "#fdf3e1", "#e8f5ee", "#f1ecf8"];
let colorIndex = 0;

function showWelcome() {
  let hour = new Date().getHours();
  let greeting = "";
  if (hour < 12) {
    greeting = "صباح الخير";
  } else if (hour < 18) {
    greeting = "مساء النور";
  } else {
    greeting = "مساء الخير";
  }
  let message = greeting + "، أهلاً وسهلاً بك في صفحة مستقبل تطبيقات الإنترنت";
  document.getElementById("welcomeBox").innerText = message;
  alert(message);
}

function changeTheme() {
  colorIndex = colorIndex + 1;
  if (colorIndex >= colors.length) {
    colorIndex = 0;
  }
  document.body.style.backgroundColor = colors[colorIndex];
}

function toggleSection() {
  let section = document.getElementById("tableSection");
  let button = document.getElementById("toggleBtn");
  section.classList.toggle("hidden");
  if (section.classList.contains("hidden")) {
    button.innerText = "إظهار الجدول";
  } else {
    button.innerText = "إخفاء الجدول";
  }
}
