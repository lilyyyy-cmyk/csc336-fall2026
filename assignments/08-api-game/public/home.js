let start = document.querySelector(".main");

//homepage imgs
let hnkGemImgs1 = ["Alexandrite_1.webp", "Amethyst_1.webp", "Antarc_anime.webp", 
                "Benitoite.webp", "Bort.webp", "Diamond_1.webp", "Euclase_1.webp", 
                "Goshenite.webp", "Jade_1.webp", "Morganite_1.webp"];
let hnkGemsImgs2 = ["Neptunite.webp", "Obsidian_1.webp", "Padparadscha_1.webp", 
                    "Phosphophyllite.webp", "Red_beryl.webp", "Rutile_1.webp", 
                    "Shinsha.webp", "Yellow_diamond.webp", "Zircon_1.webp"];

//homepage structure
const hnkGems = document.createElement("section");
hnkGems.id = "hnkGems";
start.append(hnkGems);

for (gems of hnkGemImgs1) {
    const hnkImgs = document.createElement("img");
    hnkImgs.src = `./imgs/${gems}`;
    hnkImgs.alt = gems;
    hnkGems.appendChild(hnkImgs);
}

const buttonHolder = document.createElement("div");
buttonHolder.id = "button";
start.append(buttonHolder);

const gameMode1 = document.createElement("section");
gameMode1.id = "mode1";
buttonHolder.append(gameMode1);

const mode1Button = document.createElement("button");
mode1Button.id = "button1";
mode1Button.innerHTML = "Guess the Gem!";
gameMode1.append(mode1Button);

const gameMode2 = document.createElement("section");
gameMode2.id = "mode2";
buttonHolder.append(gameMode2);

const mode2Button = document.createElement("button");
mode2Button.id = "button2";
mode2Button.innerHTML = "Choose the Right Color!";
gameMode2.append(mode2Button);

const moreHnkGems = document.createElement("section");
moreHnkGems.id = "moreGems";
start.append(moreHnkGems);

for (gems of hnkGemsImgs2) {
    const moreHnkImgs = document.createElement("img");
    moreHnkImgs.src = `./imgs/${gems}`;
    moreHnkImgs.alt = gems;
    moreHnkGems.appendChild(moreHnkImgs);
}

//homepage logic
mode1Button.addEventListener("click", (e) => {
    e.preventDefault();

    window.location.href = "./mode1.html"; //I was very unsure of how to do this, I used claude for this line
});

// mode2Button.addEventListener("click", (e) => {
//     e.preventDefault();

//     window.location.href = "./mode2.html";
// })