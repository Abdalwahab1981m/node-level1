const e = require('express');
const express = require('express')
const app = express()
const port = 3001
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));
const MyData = require("./models/mydataSchema");

app.get('/', (req, res) => {
    res.sendFile("./views/home.html", { root: __dirname })
})


mongoose
    .connect("mongodb+srv://1981As:*713098038As@mydb.ex9jp1q.mongodb.net/all-data?appName=MyDB")
    .then(() => {
        app.listen(port, () => {
            console.log(`http://localhost:${port}/`)
        })
    })
    .catch((err) => {
        console.log(err)
        console.error("Error connecting to MongoDB", err)
    });


app.get('/index.html', (req, res) => {
    res.send("<h1>تم حفظ البيانات بنجاح</h1>")
})

app.post('/', (req, res) => {

    const myData = new MyData(req.body);
    myData.save().then(() => {
        res.redirect('/index.html');
    }).catch((err) => {
        console.log(err);
    });


})


// معلومات تم الاستفادة منها تحتاج لمراجعة
// لحفظ البيانات في المونقو داتا بيز هناك طريق كثيرة منها:
// 1
// const myData = new MyData(req.body);
// الكود الأعلى هو نفس الكود اللي تحته
// 2
// const myData = new MyData({
//     userNameee: req.body.userNameee,
// });

