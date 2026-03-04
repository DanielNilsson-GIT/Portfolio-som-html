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
