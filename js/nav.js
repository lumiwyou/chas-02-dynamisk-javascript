const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#header-navigation");

function setNavigationOpen(isOpen) {
  menuButton.setAttribute("aria-expanded", String(isOpen));
  navigation.classList.toggle("is-open", isOpen);
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen);
});

const oogaElement = document.querySelector("#ooga");
let onTheLoose = false;
let hue = 0;

function ooga() {
  if (!oogaElement) return;
  alert("You have let loose the Ooga! Catch it!");
  enableOoga();
  requestAnimationFrame(oogaColorStep);
  requestAnimationFrame(oogaSchmovement);
}

function enableOoga() {
  onTheLoose = true;
  oogaElement.style.display = "block";
  oogaElement.hidden = false;
}

function oogaColorStep() {
  if (!onTheLoose) return;
  hue = (hue + 4) % 360;
  oogaElement.style.backgroundColor = `hsl(${hue}, 90%, 55%)`;
  requestAnimationFrame(oogaColorStep);
}

let x = 0;
let y = 0;
let vx = 3;
let vy = 2.5;

function oogaSchmovement() {
  if (!onTheLoose) return;

  const rect = oogaElement.getBoundingClientRect();
  const maxX = window.innerWidth - rect.width;
  const maxY = window.innerHeight - rect.height;

  x += vx;
  y += vy;

  let bounced = false;

  if (x <= 0) {
    x = 0;
    vx = Math.abs(vx);
    bounced = true;
  } else if (x >= maxX) {
    x = Math.max(0, maxX);
    vx = -Math.abs(vx);
    bounced = true;
  }

  if (y <= 0) {
    y = 0;
    vy = Math.abs(vy);
    bounced = true;
  } else if (y >= maxY) {
    y = Math.max(0, maxY);
    vy = -Math.abs(vy);
    bounced = true;
  }

  if (bounced) {
    hue = (hue + 60) % 360;
    oogaElement.style.backgroundColor = `hsl(${hue}, 90%, 55%)`;
  }

  oogaElement.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  requestAnimationFrame(oogaSchmovement);
}

function oogaCaught() {
    alert("You warrior has caught the Ooga! Huzzah!");
    onTheLoose = false;
}