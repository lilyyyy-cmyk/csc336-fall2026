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
let database = client.db("hnk-game");
let gems = database.collection("gems");
await gems.insertOne({text: "phosphophyllite"});
app.post("/gems", async (req, res) => {
    let newGem = {
        text: req.body.gemText
    }
    await gems.insertOne(newGem);
})

app.listen(port);