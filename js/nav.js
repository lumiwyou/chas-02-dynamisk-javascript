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

const educationList = document.querySelector("#educationList");
const experienceList = document.querySelector("#experienceList");

async function loadCV() {
    const cvResponse = await fetch("./cv.json");

    if (!cvResponse.ok) {
        throw new Error(cvResponse.status);
    }

    const cvData = await cvResponse.json();

    cvData.utbildning.forEach((education) => {
        const educationCard = document.createElement("div");
        educationCard.classList.add("card");
        educationCard.innerHTML = `
        <div class="title">
            <h3>${education.program}</h3>
            <p class="tag">${education.tid}</p>
        </div>
        <div class="details">
            <div class="organization">
                <img src="./img/icon/company.svg" alt>
                <p>${education.skola}</p>
            </div>
            <div class="period">
                <img src="img/icon/period.svg" alt>
                <p>${education.period.start} - ${education.period.slut}</p>
            </div>
        </div>
        `;

        educationList.appendChild(educationCard);
    })

    cvData.arbete.forEach((arbete) => {
        const experienceCard = document.createElement("div");
        experienceCard.classList.add("card");
        experienceCard.innerHTML = `
        <div class="title">
            <h3>${arbete.anställning}</h3>
            <p class="tag">${arbete.typ}</p>
        </div>
        <div class="details">
            <div class="organization">
                <img src="img/icon/company.svg" alt>
                <p>${arbete.företag}</p>
            </div>
            <div class="location">
                <img src="img/icon/location.svg"
                    alt>
                <p>${arbete.plats}</p>
            </div>
            <div class="period">
                <img src="img/icon/period.svg" alt>
                <p>${arbete.period.start} - ${arbete.period.slut}</p>
            </div>
        </div>
        `;

        experienceList.appendChild(experienceCard);
    })
}

const reposList = document.querySelector("#reposList");

async function loadRepositories() {
    try {
        reposList.innerHTML = "";

        const GH_API_ENDPOINT = "https://api.github.com/users/lumiwyou/repos"

        const reposResponse = await fetch(GH_API_ENDPOINT);

        if (!reposResponse.ok) {
            throw new Error(reposResponse.status);
        }

        const reposData = await reposResponse.json();

        let col = 0;
        let rowElement = "";
        const maxCol = 2;
        reposData.forEach((repo) => {
            if(rowElement == "") {
                rowElement = document.createElement("div");
                rowElement.classList.add("row");
            }
            if(col == maxCol) {
                // Push
                reposList.appendChild(rowElement);

                // Reset new
                rowElement = document.createElement("div");
                rowElement.classList.add("row");
                col = 0;
            }

            const colElement = document.createElement("div");
            colElement.classList.add("project-card");
            colElement.innerHTML = `
            <h4>${repo.name}</h4>
            <p>
                ${repo.description}
            </p>
            <p><span class="bold">Tech stack :
                </span>${repo.language}</p>
            <div class="links">
                <div class="link-item">
                    <img src="img/icon/github.svg" alt>
                    <a href="${repo.html_url}">View Code</a>
                </div>
            </div>
            `
            rowElement.appendChild(colElement);

            col++;
        });
    } catch (exc) {
        throw new Error(exc);
    }
}

const loadingScreen = document.querySelector("#loading-screen");

async function loadAll () {
    try {
        reposList.style.display = "none";
        await Promise.all([loadCV(), loadRepositories()]);
        loadingScreen.style.display = "none";
    } catch (exception) {
        loadingScreen.innerHTML = `<p>${exception}</p>`;
    } finally {
        reposList.style.display = "flex";
    }
}

loadAll();

const themeToggleBtn = document.querySelector("#theme-toggle-btn");
const rootElement = document.documentElement;

// Flips the theme from current theme (is{Scheme}Theme)
themeToggleBtn.addEventListener("click", () => {
    let flipToDark = rootElement.classList.contains("theme-light");
    let flipToLight = rootElement.classList.contains("theme-dark");

    // Default to flip to dark
    if(!flipToDark && !flipToLight) {
        flipToDark = true;
    }

    rootElement.classList.add(flipToDark ? "theme-dark" : "theme-light");
    rootElement.classList.remove(flipToDark ? "theme-light" : "theme-dark");

    localStorage.setItem("preferred-theme", flipToDark ? "theme-dark" : "theme-light");

    themeToggleBtn.innerHTML = `${flipToLight ? "Dark" : "Light"} mode`
});