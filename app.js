const express = require('express');
const app = express()
const port = 3001
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));// هذا السطر مهم جدا عشان يقدر يقرأ الداتا اللي جايه من الفورم فهو يحولها من شكل مشفر الى شكل مفهوم
const MyData = require("./models/mydataSchema");
app.set('view engine', 'ejs'); // هذا السطر مهم جدا عشان يقدر يعرض ملفات ال EJS اللي هي ملفات HTML لكن يمكن تكتب فيها كود جافا سكريبت

app.get('/', (req, res) => {
    MyData.find()
        .then((result) => {
            res.render("home", { mytitle: "Home Page", arr: result });
        })
        .catch((err) => {
            console.log(err);
        });

})



app.get('/index.html', (req, res) => {
    res.send("<h1>تم حفظ البيانات بنجاح</h1>")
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

