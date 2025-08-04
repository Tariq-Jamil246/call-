// DOM Elements 
const addBtn = document.getElementById("add");
const formContainer = document.querySelector(".form-container");
const closeFormBtn = document.getElementById("close-form");
const form = document.getElementById("callForm");
const stackContainer = document.querySelector(".stack-container");
const upBtn = document.getElementById("up");
const downBtn = document.getElementById("down");

// Event Listeners
addBtn.addEventListener("click", () => {
  formContainer.style.display = "block";
  stackContainer.style.visibility = "hidden"; 
});

closeFormBtn.addEventListener("click", () => {
  formContainer.style.display = "none";
  stackContainer.style.visibility = "visible"; 
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const imageUrl = document.getElementById("imageUrl").value;
  const fullName = document.getElementById("fullName").value;
  const homeTown = document.getElementById("homeTown").value;
  const purpose = document.getElementById("purpose").value;
  const category = document.querySelector("input[name='category']:checked")?.value;

  if (!imageUrl || !fullName || !homeTown || !purpose || !category) {
    alert("Please fill all fields!");
    return;
  }

  saveToLocalStorage({ imageUrl, fullName, homeTown, purpose, category });
  form.reset();
  formContainer.style.display = "none";
  stackContainer.style.visibility = "visible"; 
  showCards();
});

// Functions
function saveToLocalStorage(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStack() {
  const cards = document.querySelectorAll(".stack-container .card"); 
  cards.forEach((card, index) => {
    card.style.zIndex = cards.length - index; 
    card.style.transform = `translateY(${index * 10}px) scale(${1 - index * 0.02})`;
    card.style.opacity = `${1 - index * 0.1}`; 
  });
}

function showCards() {
  stackContainer.innerHTML = "";
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    const card = document.createElement("div");
    card.className = `card card${index + 1}`;

    card.innerHTML = `
      <img src="${task.imageUrl}" alt="${task.fullName}" class="avatar">
      <h2>${task.fullName}</h2>
      <div class="info-row">
        <span class="label">Home town</span>
        <span class="value">${task.homeTown}</span>
      </div>
      <div class="info-row">
        <span class="label">Purpose</span>
        <span class="value">${task.purpose}</span>
      </div>
      <div class="info-row">
        <span class="label">Category</span>
        <span class="value">${task.category}</span>
      </div>
      <div class="actions">
        <button class="call">☎ Call</button>
        <button class="message">Message</button>
      </div>
    `;

    stackContainer.appendChild(card);
  });
  
  updateStack(); 
}


upBtn.addEventListener("click", () => {
  const lastChild = stackContainer.lastElementChild;
  if (lastChild) {
    stackContainer.insertBefore(lastChild, stackContainer.firstElementChild);
    updateStack();
  }
});

downBtn.addEventListener("click", () => {
  const firstChild = stackContainer.firstElementChild;
  if (firstChild) {
    stackContainer.appendChild(firstChild);
    updateStack();
  }
});

// Initialize
showCards();