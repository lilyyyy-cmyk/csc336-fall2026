import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

let app = express();
let key = process.env.RESTCOUNTRIES_KEY;
let port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

let database = client.db("mail-game");
let mail = database.collection("mail");

app.get("/countries", async (req, res) => {
    const response = await fetch("https://api.restcountries.com/countries/v5", 
    { headers: { 'Authorization': `Bearer ${key}` } }
    );
    const data = await response.json();
});

app.listen(port, () => { 
    console.log(`${port}`);
});