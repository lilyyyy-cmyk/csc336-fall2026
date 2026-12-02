//mode1 page structure
const secondStart = document.querySelector(".secondMain");

const secondHolder = document.createElement("section");
secondHolder.id = "second";
secondStart.append(secondHolder);

const homeButton = document.createElement("button");
homeButton.id = "button3";
homeButton.innerHTML = "Back Home";
secondHolder.append(homeButton);

const scoreSection = document.createElement("section");
scoreSection.id = "scoreSect";
secondStart.append(scoreSection);

const scoreText = document.createElement("p");
scoreSection.append(scoreText);

const answerText = document.createElement("p");
scoreSection.append(answerText);

const imgSection = document.createElement("section");
imgSection.id = "imgSect";
secondStart.append(imgSection);

const thirdHolder = document.createElement("section");
thirdHolder.id = "third";
secondStart.append(thirdHolder);

//mode1 page logic
homeButton.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./index.html"
});

let score = 0;
scoreText.textContent = `Score: ${score}`;

const getBirdImgsGuess = async () => {
    imgSection.innerHTML = "";
    thirdHolder.innerHTML = "";

    const response = await fetch(`/birds?num=4`);
    let birdData = await response.json();

    let correct = birdData[0];

    let birdImgs = document.createElement("img");
    birdImgs.id = "guessImg";
    birdImgs.src = correct.big;
    birdImgs.alt = "not telling";

    imgSection.appendChild(birdImgs);

    birdData.forEach((bird) => {
        let choices = document.createElement("button");
        choices.id = "guessButton";
        choices.textContent = bird.name;
        choices.style.order = Math.floor(Math.random() * 100);

        choices.addEventListener("click", () => {
            thirdHolder.querySelectorAll("button").forEach((button) => {
                button.disabled = true;
            });

            if (bird.name === correct.name) {
                score++;
                scoreText.textContent = `Score: ${score}`;

                if (score === 5) {
                    answerText.textContent = "YOU WIN!!!!!";
                    return;
                }
                answerText.textContent = "Correct!";
                
            } else {
                score = 0;
                scoreText.textContent = `Score: ${score}`;
                answerText.textContent = `Wrong...${correct.name} is correct`;
            }
            
            setTimeout(getBirdImgsGuess, 1500);
        });

        thirdHolder.append(choices);
    });
}

getBirdImgsGuess();

