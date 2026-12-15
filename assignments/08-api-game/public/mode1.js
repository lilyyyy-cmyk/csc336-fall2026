//mode1 page structure
const secondStart = document.querySelector(".secondMain"); //entire mode1 page
const scoreForm = document.querySelector(".scoreForm");
const scoreInput = document.querySelector("#scoreInput");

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
// imgSection.append(scoreForm, scoreInput);
secondStart.append(imgSection);

const thirdHolder = document.createElement("section");
thirdHolder.id = "third";
secondStart.append(thirdHolder);

//mode1 page logic
homeButton.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./index.html"
});

const leaderBird = async () => {
    imgSection.append(scoreForm, scoreInput);
    scoreForm.innerHTML = "Send to LeaderBird";
    scoreForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        let leaderBirdData = {
            score: scoreInput.value
        }

        await fetch("/birds", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(leaderBirdData)
        });
    })
    // scoreInput.innerHTML = "";
}

let score = 0; //define score outside of function lest it change after every answer pressed
scoreText.textContent = `Score: ${score}`;

const getBirdImgsGuess = async () => {
    imgSection.innerHTML = ""; //these two lines clear these sections of contents
    thirdHolder.innerHTML = "";

    const response = await fetch("/birds?num=4"); //query added, for four buttons
    let birdData = await response.json();

    let correct = birdData[0]; //0 index is always the right answer

    let birdImgs = document.createElement("img");
    birdImgs.id = "guessImg";
    birdImgs.src = correct.big; //using key again
    birdImgs.alt = "not telling"; //can't give away the answer if it doesn't load

    imgSection.appendChild(birdImgs);

    birdData.forEach((bird) => {
        let choices = document.createElement("button"); //loops for the four buttons
        choices.classList = "guessButton";
        choices.textContent = bird.name;
        choices.style.order = Math.floor(Math.random() * 100); //css styling that randomizes contents if display is flex

        choices.addEventListener("click", () => {
            thirdHolder.querySelectorAll("button").forEach((button) => { //accounts for every button in the holder
                button.disabled = true; //disables buttons after an answer button is clicked
            });

            if (bird.name === correct.name) {
                score++;
                scoreText.textContent = `Score: ${score}`; //updates added score

                if (score === 5) { //you win if you guess 5 in a row correct
                    answerText.textContent = "YOU WIN!!!!!";
                    setTimeout(getBirdImgsGuess, 1500);
                    scoreInput.innerHTML = "";
                    leaderBird();
                    return;
                }
                answerText.textContent = "Correct!";
                
            } else {
                score = 0;
                scoreText.textContent = `Score: ${score}`; //updates score to initial 0
                answerText.textContent = `Wrong...${correct.name} is correct`;
            }
            
            setTimeout(getBirdImgsGuess, 1500); //callback for slight pause in between "rounds"
        });

        thirdHolder.append(choices);
    });
}

getBirdImgsGuess(); 

