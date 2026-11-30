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