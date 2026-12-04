const focusNotesToggleButton = document.getElementById("focus-notes-toggle");
const focusNotesPanel = document.getElementById("focus-notes");
const catToggleButton = document.getElementById("cat-toggle");
const catMessage = document.getElementById("cat-message");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.getElementById("primary-nav");
const menuIcon = menuToggle.querySelector("span");
const copyEmailButton = document.getElementById("copy-email");
const copyEmailStatus = document.getElementById("copy-email-status");

document.getElementById("year").textContent = new Date().getFullYear();

let copyStatusTimeout;

const catMessagesList = [
  "Purr! Pick a level and explore Susan’s projects ✨",
  "Quest tip: Visit Character Info to learn more about Susan 💜",
  "Ready for a new quest together? Head to Contact 🐾",
];

function handleToggleMenu() {
  // toggle() is a built-in JavaScript method. Here it does two things:
  // 1. If the nav doesn’t have is-open, it adds it.
  // 2. If the nav already has is-open, it removes it.
  // It returns true after adding the class and false after removing it.
  const isOpen = primaryNav.classList.toggle("is-open");

  menuIcon.textContent = isOpen ? "×" : "☰";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

function handleCloseMenu() {
  primaryNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
  menuIcon.textContent = "☰";
}

function handleCloseMenuWithKeyboard(event) {
  if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
    handleCloseMenu();
    menuToggle.focus();
  }
}

async function handleCopyEmail() {
  clearTimeout(copyStatusTimeout);

  // navigator.clipboard is the access to the browser’s clipboard, and writeText() the action that puts a string there.
  try {
    await navigator.clipboard.writeText("susan.seguracastro@gmail.com");
    copyEmailStatus.textContent = "Email copied!";
    copyStatusTimeout = setTimeout(() => {
      copyEmailStatus.textContent = "";
    }, 3000);
  } catch {
    copyEmailStatus.textContent =
      "Couldn’t copy email. Try Send email instead.";
  }
}

function getRandomCatMessage(messageList) {
  // • Math.random() → Picks a random decimal between 0 and 0.99... (e.g., 0.72).
  // • * items.length → Multiplies that decimal by the list's length (0.72 * 3 = 2.16).
  // • Math.floor(...) → Rounds down the decimal to get a whole number, since an index can't have decimals (2).
  // • items[...] → Grabs the item at that index
  return messageList[Math.floor(Math.random() * messageList.length)];
}

function handleToggleFocusNotes() {
  focusNotesPanel.hidden = !focusNotesPanel.hidden;

  if (!focusNotesPanel.hidden) {
    focusNotesToggleButton.ariaExpanded = "true";
    focusNotesToggleButton.textContent = "Hide build notes";
  } else {
    focusNotesToggleButton.ariaExpanded = "false";
    focusNotesToggleButton.textContent = "View build notes";
  }
}

function handleToggleCatMessage() {
  catMessage.hidden = !catMessage.hidden;

  if (!catMessage.hidden) {
    catMessage.textContent = getRandomCatMessage(catMessagesList);
    catToggleButton.ariaExpanded = "true";
  } else {
    catToggleButton.ariaExpanded = "false";
  }
}

focusNotesToggleButton.addEventListener("click", handleToggleFocusNotes);
catToggleButton.addEventListener("click", handleToggleCatMessage);
menuToggle.addEventListener("click", handleToggleMenu);
document.addEventListener("keydown", handleCloseMenuWithKeyboard);
copyEmailButton.addEventListener("click", handleCopyEmail);

primaryNav
  .querySelectorAll("a")
  .forEach((menuOption) =>
    menuOption.addEventListener("click", handleCloseMenu),
  );
