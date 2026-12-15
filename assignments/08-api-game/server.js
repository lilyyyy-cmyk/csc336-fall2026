import dns from "node:dns"; //first two lines were for testing server locally
dns.setServers(["8.8.8.8", "1.1.1.1"]); 
import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

let app = express();
let port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

// The connection string has our password in it, so it lives in .env
let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

// A database holds collections. A collection holds documents (just objects).
// Neither has to exist yet: Mongo creates them the first time we insert.
let database = client.db("bird-game");
let birds = database.collection("birds");
// await birds.insertOne({text: "green heron's are cool"}); //inserted into mongodb collection

app.get("/birds", async (req, res) => {
    try {
        let response = await fetch("https://api.inaturalist.org/v1/taxa?taxon_id=3&rank=species&per_page=60");
        let data = await response.json();

        let num = Number(req.query.num); //instantiating query variable 

        let birdData = data.results //data is all in a results array
        .filter((bird) => bird.default_photo) //filters data for birds with photos
        .map((bird) => ({
            name: bird.preferred_common_name || bird.name, //some common names aren't listed
            img: bird.default_photo.url, //original size
            big: bird.default_photo.medium_url, //bigger size
            attr: bird.default_photo.attribution //forgot I added this, shows the copyright
        }))
        .sort(() => Math.random() - 0.5) //randomizes mapped birds
        .slice(0, num); //starts from 0 index to num index

        res.json(birdData); //jsonifies data 
    }

    catch (err) {
        console.error(err);
        res.status(500).json({ error: "failed to fetch bird data" }); //shows error status with error
    }
});

app.post("/birds", async (req, res) => { //something i may add in later
    let inputData = {
        text: req.body.score
    };
    await birds.insertOne(inputData);

    res.json({ message: `Added: ${inputData.score}`});
})

app.listen(port, () => { 
    console.log(`${port}`);
});