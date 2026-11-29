let start = document.querySelector(".main");

//let gemTypes = [];
let hnkGemImgs1 = ["Alexandrite_1.webp", "Amethyst_1.webp", "Antarc_anime.webp", 
                "Benitoite.webp", "Bort.webp", "Diamond_1.webp", "Euclase_1.webp", 
                "Goshenite.webp", "Jade_1.webp", "Morganite_1.webp"];
let hnkGemsImgs2 = ["Neptunite.webp", "Obsidian_1.webp", "Padparadscha_1.webp", 
                    "Phosphophyllite.webp", "Red_beryl.webp", "Rutile_1.webp", 
                    "Shinsha.webp", "Yellow_diamond.webp", "Zircon_1.webp"];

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
gameMode1.innerHTML = "Guess the Gem!";
buttonHolder.append(gameMode1);

const gameMode2 = document.createElement("section");
gameMode2.id = "mode2";
gameMode2.innerHTML = "Choose the Right Color!";
buttonHolder.append(gameMode2);

