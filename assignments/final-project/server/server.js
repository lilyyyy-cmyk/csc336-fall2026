import dns from "node:dns"; 
dns.setServers(["8.8.8.8", "1.1.1.1"]); //first two lines are so that I can properly watch the server on localhost 3000
import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

let app = express();
let key = process.env.RESTCOUNTRIES_KEY; //gets my api key from .env
let port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

let database = client.db("mail-game");

let countries = database.collection("countries"); //country collection on mongo
let envelopes = database.collection("envelopes"); //envelope collection on mongo
//let attempts = database.collection("attempts");

const loadCountries = async () => { //gets the countries from the api
    const amount = await countries.countDocuments(); //gets the amount of countries in the collection
    if (amount > 0) return; //if it's greater than 0 it gets returned

    const response = await fetch("https://api.restcountries.com/countries/v5", 
        { headers: { 'Authorization': `Bearer ${key}` } }); //fetching api with key
    
    const data = await response.json();

    const list = data.data.objects.filter((country) => country.flag.url_png).map((country) => ({ //mapping to the specific data
        code: country.codes.alpha_2,
        common: country.names.common,
        capitals: country.capitals.map((c) => c.name), //need to map to get specific names
        flag: country.flag.url_png,
        region: country.region,
        calling_codes: country.calling_codes,
        languages: country.languages.map((l) => l.name) //same for here
    }));

    await countries.insertMany(list); //inserts the data into the countries collection
}

const fillEnvelopes = async () => {
    const amount = await envelopes.countDocuments(); //same as in loadCountries()
    if (amount > 0) return;

    const allCountries = await countries.find().toArray(); //iterates and returns documents in countries

    const list = allCountries.map((country) => ({
        countryCode: country.code, //specifies the country code
        status: "unsorted" //specifies the status
    }));

    await envelopes.insertMany(list); //same as in loadCountries()
}

await loadCountries(); //calling functions
await fillEnvelopes();

app.get("/api/countries", async (req, res) => { //endpoint
    const list = await countries.find().toArray();
    res.json(list.sort(() => Math.random() - 0.5)); //jsonifies the data and randomizes the countries
});

app.get("/api/envelopes", async (req, res) => { //endpoint
    const unsorted = await envelopes.find({ status: "unsorted" }).toArray(); //puts these documents in an array
    const allCountries = await countries.find().toArray();

    const result = unsorted.map((envelope) => {
        const country = allCountries.find((c) => c.code === envelope.countryCode); //unsorted code = envelople code
    
        return { //returns this specific data
            _id: envelope._id,
            common: country.common,
            capitals: country.capitals,
            region: country.region,
            calling_codes: country.calling_codes,
            languages: country.languages
        };
    });

    res.json(result.sort(() => Math.random() - 0.5)); //randomizes envelopes
});

app.post("/api/envelopes/:id/sort", async (req, res) => {
    const guess = req.body.countryCode; //countryCode of the guessed flag
    const id = new ObjectId(req.params.id);

    const envelope = await envelopes.findOne({ _id: id }); //gives an envelope an id
    const correct = envelope.countryCode === guess; //if the country code of the envelope and guess are the same

    if (correct) {
        await envelopes.updateOne({ _id: id}, { $set: { status: "sorted" }}); //envelope is now sorted
    }

    res.json({ correct: correct });
});



app.listen(port, () => { 
    console.log(`${port}`);
});