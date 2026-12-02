import dns from "node:dns";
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
// await birds.insertOne({text: "green heron's are cool"});

app.get("/birds", async (req, res) => {
    try {
        let response = await fetch("https://api.inaturalist.org/v1/taxa?taxon_id=3&rank=species&per_page=60");
        let data = await response.json();

        let num = Number(req.query.num);

        let birdData = data.results
        .filter((bird) => bird.default_photo)
        .map((bird) => ({
            name: bird.preferred_common_name || bird.name,
            img: bird.default_photo.url,
            big: bird.default_photo.medium_url,
            attr: bird.default_photo.attribution
        }))
        .sort(() => Math.random() - 0.5)
        .slice(0, num);

        res.json(birdData);
    }

    catch (err) {
        console.error(err);
        res.status(500).json({ error: "failed to fetch bird data" });
    }
});

app.listen(port, () => {
    console.log(`${port}`);
});