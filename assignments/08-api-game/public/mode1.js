//mode1 page structure
const secondStart = document.querySelector(".secondMain");

const secondHolder = document.createElement("section");
secondHolder.id = "second";
secondStart.append(secondHolder);

const homeButton = document.createElement("button");
homeButton.id = "button3";
homeButton.innerHTML = "Back Home";
secondHolder.append(homeButton);

const imgSection = document.createElement("section");
imgSection.id = "imgSect";
secondStart.append(imgSection);

//mode1 page logic
const loadGemImgs = async () => {
    const response = await fetch("/gems");
    const data = await response.json();

    data.results.forEach((gems) => {
        let gemImgs = document.createElement("img");
        gemImgs.src = `https://gemfyi.com/${gems.image_path}`;
        gemImgs.alt = gems.name;

        imgSection.append(gemImgs);
    });
}

homeButton.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./index.html"
});

loadGemImgs();