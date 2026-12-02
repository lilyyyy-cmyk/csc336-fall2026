let start = document.querySelector(".main"); //entire home page

//homepage structure
const topBirds = document.createElement("section");
topBirds.id = "birdTop";
start.append(topBirds);

const buttonHolder = document.createElement("div");
buttonHolder.id = "button";
start.append(buttonHolder);

const gameMode1 = document.createElement("section");
gameMode1.id = "mode1";
buttonHolder.append(gameMode1);

const mode1Button = document.createElement("button");
mode1Button.id = "button1";
mode1Button.innerHTML = "Guess the Bird!";
gameMode1.append(mode1Button);

const bottomBirds = document.createElement("section");
bottomBirds.id = "birdBottom";
start.append(bottomBirds);

//homepage logic
const getBirdImgsTop = async (num) => {
    const response = await fetch(`/birds?num=${num}`); //query used here
    let birdData = await response.json();

    birdData.forEach((bird) => {
        let birdImgs = document.createElement("img");
        birdImgs.id = "topImgs";
        birdImgs.src = bird.img; //using keys from server.js
        birdImgs.alt = bird.name;

        topBirds.appendChild(birdImgs);
    });
}

const getBirdImgsBottom = async (num) => {
    const response = await fetch(`/birds?num=${num}`);
    let birdData = await response.json();

    birdData.forEach((bird) => {
        let birdImgs = document.createElement("img");
        birdImgs.id = "bottomImgs";
        birdImgs.src = bird.img;
        birdImgs.alt = bird.name;

        bottomBirds.appendChild(birdImgs); //same thing in a different section
    });
}

mode1Button.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./mode1.html"; //I was very unsure of how to do this, I used claude for this line
}); //points to location

getBirdImgsTop(15); //num amount
getBirdImgsBottom(15);