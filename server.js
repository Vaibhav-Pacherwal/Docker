const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const MongoClient = require("mongodb").MongoClient;
require("dotenv").config();
const app = express();

app.use(express.urlencoded({extended: true}));

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
});

// connectDB();
const MONGO_URI = process.env.MONGO_URI;
const client = new MongoClient(MONGO_URI);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/getUsers", async (req, res) => {
    await client.connect();
    console.log("Connected to mongodb!");

    const db = client.db("my-sample-db");
    const data = await db.collection('users').find({}).toArray();

    await client.close();
    res.status(201).json({data});
});

app.post("/addUser", async (req, res) => {
    const { email, username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    await client.connect();
    const db = client.db("my-sample-db");
    const data = await db.collection('users').insertOne({email: email, username: username, password: hashedPassword});
    res.status(201).json({message: "Data inserted into DB", data});
});

