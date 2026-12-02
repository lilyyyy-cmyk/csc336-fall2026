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
homeButton.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./index.html"
});