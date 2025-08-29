// Counters
let heartCount = 0;
let coinCount = 100;
let copyCount = 0;

// Elements
const heartCounter = document.getElementById("heartCount");
const coinCounter = document.getElementById("coinCount");
const copyCounter = document.getElementById("copyCount");
const historyList = document.getElementById("historyList");
const clearHistoryBtn = document.getElementById("clearHistory");

// Heart Buttons
document.querySelectorAll(".heartBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    heartCount++;
    heartCounter.textContent = heartCount;
  });
});

// Copy Buttons
document.querySelectorAll(".copyBtn").forEach((btn, index) => {
  btn.addEventListener("click", () => {
    const number = btn.parentElement.parentElement.querySelector("p").textContent;
    navigator.clipboard.writeText(number).then(() => {
      alert("Copied: " + number);
      copyCount++;
      copyCounter.textContent = copyCount;
    });
  });
});

// Call Buttons
document.querySelectorAll(".callBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    const service = btn.getAttribute("data-service");
    const number = btn.getAttribute("data-number");

    if (coinCount < 20) {
      alert("Not enough coins to make a call!");
      return;
    }

    coinCount -= 20;
    coinCounter.textContent = coinCount;

    alert(`Calling ${service} at ${number}`);

    const time = new Date().toLocaleTimeString();
    const li = document.createElement("li");
    li.textContent = `${service} (${number}) - ${time}`;
    historyList.appendChild(li);
  });
});

// Clear History
clearHistoryBtn.addEventListener("click", () => {
  historyList.innerHTML = "";
});
