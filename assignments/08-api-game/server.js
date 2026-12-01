import express from "express";
import { MongoClient } from "mongodb";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

// connect to mongodb
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

console.log("Connected to MongoDB");

const db = client.db("pokemon-game");
const scores = db.collection("scores");

// get two random pokemon from the API
app.get("/round", async (req, res) => {
    let id1 = Math.floor(Math.random() * 1025) + 1;
    let id2 = Math.floor(Math.random() * 1025) + 1;

    // avoid getting the same pokemon twice
    while (id1 === id2) {
        id2 = Math.floor(Math.random() * 1025) + 1;
    }

    let response1 = await fetch("https://pokeapi.co/api/v2/pokemon/" + id1);
    let response2 = await fetch("https://pokeapi.co/api/v2/pokemon/" + id2);

    let pokemon1 = await response1.json();
    let pokemon2 = await response2.json();

    // pick a random stat
    let stats = ["hp", "attack", "defense", "special-attack", "special-defense", "speed"];
    let stat = stats[Math.floor(Math.random() * stats.length)];

    let value1 = 0;
    let value2 = 0;

    // find the stat for each pokemon
    for (let item of pokemon1.stats) {
        if (item.stat.name === stat) {
            value1 = item.base_stat;
        }
    }

    for (let item of pokemon2.stats) {
        if (item.stat.name === stat) {
            value2 = item.base_stat;
        }
    }

    // originally returned all the API data but only need these values
    let output = {
        stat: stat,
        pokemon1: {
            name: pokemon1.name,
            image: pokemon1.sprites.front_default,
            value: value1
        },
        pokemon2: {
            name: pokemon2.name,
            image: pokemon2.sprites.front_default,
            value: value2
        }
    }

    res.json(output);
});

// save the name and score to mongodb
app.post("/score", async (req, res) => {
    let data = {
        name: req.body.name,
        score: Number(req.body.score)
    }

    await scores.insertOne(data);

    res.json({
        message: "Score saved!"
    });
});

// get the top 10 scores
app.get("/leaderboard", async (req, res) => {
    let leaderboard = await scores.find({})
        .sort({ score: -1 })
        .limit(10)
        .toArray();

    res.json(leaderboard);
});

app.listen(port);