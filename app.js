const e = require('express');
const express = require('express')
const app = express()
const port = 3001
const mongoose = require('mongoose');


app.get('/', (req, res) => {
    res.sendFile("./views/home.html", { root: __dirname })
})


mongoose
    .connect("mongodb+srv://1981As:*713098038As@mydb.ex9jp1q.mongodb.net/all-data?appName=MyDB")
    .then(() => {
        console.log("Connected to MongoDB")
        app.listen(port, () => {
            console.log(`http://localhost:${port}/`)
        })
    })
    .catch((err) => {
        console.log(err)
        console.error("Error connecting to MongoDB", err)
    });



