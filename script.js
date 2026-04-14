// =============================================
//   INCREDIBLE INDIA — script.js
//   Task 1 — Basics of Web Development
//   JavaScript interactions for the travel page
// =============================================
function showWish() {
  alert("✈️ 📍 View Places!");

  var toast = document.getElementById("toast");
  toast.style.display = "block";

  setTimeout(function () {
    toast.style.display = "none";
  }, 3000);
}

function goToSite() {
  alert("Your journey starts now!");
  window.open("https://www.makemytrip.com", "_blank");
}