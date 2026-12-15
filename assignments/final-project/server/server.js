import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import "dotenv/config";
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

let app = express();
let key = process.env.RESTCOUNTRIES_KEY;
let port = process.env.PORT || 3000;

app.use(express.static("../client/public"));
app.use(express.json());

let client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
console.log("Connected to MongoDB");

let database = client.db("mail-game");

let countries = database.collection("countries");
let envelopes = database.collection("envelopes");
let attempts = database.collection("attempts");

const loadCountries = async () => {
    const amount = await countries.countDocuments();
    if (amount > 0) return;

    const response = await fetch("https://api.restcountries.com/countries/v5", 
        { headers: { 'Authorization': `Bearer ${key}` } });
    
    const data = await response.json();

    const list = data.data.objects.map((country) => ({
        code: country.codes.alpha_2,
        common: country.names.common,
        capitals: country.capitals.map((c) => c.name),
        flag: country.flag.url_png,
        region: country.region,
        calling_codes: country.calling_codes,
        languages: country.languages.map((l) => l.name)
    }));

    await countries.insertMany(list);
}

const fillEnvelopes = async () => {
    const amount = await envelopes.countDocuments();
    if (amount > 0) return;

    const allCountries = await countries.find().toArray();

    const list = allCountries.map((country) => ({
        countryCode: country.code,
        status: "unsorted"
    }));

    await envelopes.insertMany(list);
}

await loadCountries();
await fillEnvelopes();

app.get("/api/countries", async (req, res) => {
    const list = await countries.find().toArray();
    res.json(list);
});

app.get("/api/envelopes", async (req, res) => {
    const unsorted = await envelopes.find({ status: "unsorted" }).toArray();
    const allCountries = await countries.find().toArray();

    const result = unsorted.map((envelope) => {
        const country = allCountries.find((c) => c.code === envelope.countryCode);
    
        return {
            _id: envelope._id,
            common: country.common,
            capitals: country.capitals,
            region: country.region,
            calling_codes: country.calling_codes,
            languages: country.languages
        };
    });

    res.json(result);
});

app.post("/api/envelopes/:id/sort", async (req, res) => {
    const guess = req.body.countryCode;
    const id = new ObjectId(req.params.id);

    const envelope = await envelopes.findOne({ _id: id });
    const correct = envelope.countryCode === guess;

    if (correct) {
        await envelopes.updateOne({ _id: id}, { $set: { status: "sorted" }});
    }

    res.json({ correct: correct });
});

app.listen(port, () => { 
    console.log(`${port}`);
});