import express from "express";
import { MongoClient, ObjectId } from "mongodb";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"));
app.use(express.json());

// connect to mongodb
const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();

console.log("Connected to MongoDB");

// access the watchlist database and stocks collection
const db = client.db("stock-watchlist");
const stocks = db.collection("stocks");

// get stocks from the database
app.get("/api/stocks", async (req, res) => {
    let sector = req.query.sector;
    let maxPrice = req.query.maxPrice;
    let filter = {};

    // filter stocks by sector if selected
    if (sector !== undefined) {
        if (sector !== "All") {
            filter.sector = sector;
        }
    }

    // filter stocks by reference price if selected
    if (maxPrice !== undefined) {
        if (maxPrice !== "All") {
            filter.price = { $lt: Number(maxPrice) };
        }
    }

    // get matching stocks and sort them by ticker
    let allStocks = await stocks.find(filter)
        .sort({ ticker: 1 })
        .toArray();

    res.json(allStocks);
});

// add a new stock to the database
app.post("/api/stocks", async (req, res) => {
    let newStock = {
        ticker: req.body.ticker,
        name: req.body.name,
        sector: req.body.sector,
        price: Number(req.body.price),
        targetPrice: Number(req.body.targetPrice),
        notes: req.body.notes
    };

    await stocks.insertOne(newStock);

    // return the updated watchlist
    let allStocks = await stocks.find({}).toArray();

    res.json(allStocks);
});

// update an existing stock using its id
app.put("/api/stocks/:id", async (req, res) => {
    let id = new ObjectId(req.params.id);

    let updatedStock = {
        ticker: req.body.ticker,
        name: req.body.name,
        sector: req.body.sector,
        price: Number(req.body.price),
        targetPrice: Number(req.body.targetPrice),
        notes: req.body.notes
    };

    await stocks.updateOne(
        { _id: id },
        { $set: updatedStock }
    );

    let allStocks = await stocks.find({}).toArray();

    res.json(allStocks);
});

// remove a stock from the database
app.delete("/api/stocks/:id", async (req, res) => {
    let id = new ObjectId(req.params.id);

    await stocks.deleteOne({ _id: id });

    let allStocks = await stocks.find({}).toArray();

    res.json(allStocks);
});

// group stocks by sector and count how many are in each
app.get("/api/sectors", async (req, res) => {
    let sectors = await stocks.aggregate([
        { $group: { _id: "$sector", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
    ]).toArray();

    res.json(sectors);
});

app.listen(port);