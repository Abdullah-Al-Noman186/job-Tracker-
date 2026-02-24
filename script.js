const availableSection = document.getElementById("availableSection");
const interviewSection = document.getElementById("interviewSection");
const rejectedSection = document.getElementById("rejectedSection");

const totalCount = document.getElementById("totalCount");
const interviewCount = document.getElementById("interviewCount");
const rejectedCount = document.getElementById("rejectedCount");

const availableTabCount = document.getElementById("availableTabCount");
const interviewTabCount = document.getElementById("interviewTabCount");
const rejectedTabCount = document.getElementById("rejectedTabCount");

function updateCounts() {
  const allCards = document.querySelectorAll(".job-card");
  const interviewCards = document.querySelectorAll('[data-status="interview"]');
  const rejectedCards = document.querySelectorAll('[data-status="rejected"]');
  const availableCards = document.querySelectorAll('[data-status="applied"]');

  totalCount.innerText = allCards.length;
  interviewCount.innerText = interviewCards.length;
  rejectedCount.innerText = rejectedCards.length;

  availableTabCount.innerText = availableCards.length;
  interviewTabCount.innerText = interviewCards.length;
  rejectedTabCount.innerText = rejectedCards.length;

  checkEmpty(interviewSection);
  checkEmpty(rejectedSection);
}

function checkEmpty(section) {
  if (section.children.length === 0) {
    section.innerHTML = `<p class="empty">No jobs available</p>`;
  } else {
    const emptyMsg = section.querySelector(".empty");
    if (emptyMsg) emptyMsg.remove();
  }
}

document.addEventListener("click", function (e) {

  const card = e.target.closest(".job-card");
  if (!card) return;

  // Interview Click
  if (e.target.classList.contains("btn-interview")) {
    card.dataset.status = "interview";
    interviewSection.appendChild(card);
    updateCounts();
  }

  // Reject Click
  if (e.target.classList.contains("btn-reject")) {
    card.dataset.status = "rejected";
    rejectedSection.appendChild(card);
    updateCounts();
  }

  // Delete Click
  if (e.target.classList.contains("btn-delete")) {
    card.remove();
    updateCounts();
  }
});

updateCounts();