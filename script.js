const secretCode = [1, 3, 3, 7];
let keyCombo = [];
document.addEventListener("keydown", (button) => {
    keyCombo.push(button.key);
    if (keyCombo.length === 5) {
        keyCombo.length = 0;
    }
    if (keyCombo.join("") === secretCode.join("")) {
        activateEasterEggModal();
        keyCombo.length = 0;
    }
}); //fixa så att modal täcker hela skärmen samt att man ska kunna skriva 1337 närsom (även om det ör påbörjat)

function activateEasterEggModal() {
    const eem = document.getElementById("eastereggmodal");
    if (eem.querySelector(".modal_content")) return;
    const modalelement = document.createElement("div");
    modalelement.innerHTML = `<h1>"ELIIIIIT!"</h1>
    <br></br>
                <a id="closeeasteregg">Close</a>`;

    modalelement.classList.add("modal_content");
    eem.appendChild(modalelement);
    eem.style.visibility = "visible";
    eem.style.opacity = 1;
    const linkclose = document.getElementById("closeeasteregg");
    linkclose.classList.add("modal_content", "a");
    linkclose.addEventListener("click", () => {
        eem.style.visibility = "hidden";
        eem.style.opacity = 0;
        modalelement.remove();
    });
}

async function getworkXP() {
    const result = await fetch("cv.json");
    const data = await result.json();
    addWorkXP(data);
}

function addWorkXP(workinfo) {
    const placement = document.querySelector(".workXP");
    workinfo.workxp.forEach((workinfoelement) => {
        const workelement = document.createElement("div");

        workelement.innerHTML = `
                <ul>
                    <li><h3>${workinfoelement.title}</h3></li>
                    <p>
                     ${workinfoelement.description.join(" ")}
                    </p>
                    </ul>`;
        placement.appendChild(workelement);
    });
}

getworkXP();

const clicksurface = document.getElementById("secret_click");
if (clicksurface) {
    let clicked = false;
    let clickcounter = 0;
    clicksurface.addEventListener("click", () => {
        clickcounter++;
        let heropic = document.querySelector(".introduction");
        if (!clicked) {
            if (clickcounter === 5) {
                heropic.style.backgroundImage = "url('/images/bwpaj.png')";
                clickcounter = 0;
                clicked = true;
                return;
            }
            heropic.style.backgroundImage = "url('/images/bgbw.svg')";
            clicked = true;
        } else {
            if (clickcounter === 5) {
                heropic.style.backgroundImage = "url('/images/färgpaj.png')";
                clickcounter = 0;
                clicked = false;
                return;
            }
            heropic.style.backgroundImage = "url('/images/bakgrund-intro.svg')";
            clicked = false;
        }
    });
}

async function getGitProjectsdata() {
    try {
        let loaderplacement = document.getElementById("gitlist");
        let loader = document.createElement("div");
        loader.innerHTML = `<br><br><br><br><br><p>Page loading...</p>`;
        loaderplacement.appendChild(loader);
        const response = await fetch(
            `https://api.github.com/users/DanielNilsson-GIT/repos`,
        );
        if (!response.ok) {
            loader.innerHTML = `<p>Datan kunde inte hämtas. Försök igen senare</p>`;
            throw new Error("Datan kunde inte hämtas. " + response.statusText);
        }
        const gitData = await response.json();
        loader.remove();
        console.log("lyckades");
        displayGitprojects(gitData);
    } catch (error) {
        console.error("ett fel inträffade", error.message);
    }
}

function displayGitprojects(projects) {
    const placementofdata = document.getElementById("gitlist");

    projects.forEach((project) => {
        const gitElement = document.createElement("div");
        gitElement.innerHTML = `
        <h2>${project.name}</h2>
        <p><strong>About:</strong> ${project.description}</p>
        <p><strong>Languages used:</strong> ${project.language}</p>
        <p><strong>Project type:</strong> School</p>
        <br>
        <br>
        `;

        placementofdata.appendChild(gitElement);
    });
}
getGitProjectsdata();

//createelement div med gitprojekt med foreach
