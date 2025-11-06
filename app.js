const express = require('express');
const app = express()
const port = 3001
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));// هذا السطر مهم جدا عشان يقدر يقرأ الداتا اللي جايه من الفورم فهو يحولها من شكل مشفر الى شكل مفهوم
const MyData = require("./models/mydataSchema");
app.set('view engine', 'ejs'); // هذا السطر مهم جدا عشان يقدر يعرض ملفات ال EJS اللي هي ملفات HTML لكن يمكن تكتب فيها كود جافا سكريبت
app.use(express.static('public'));// هذا السطر مهم جدا عشان يقدر يعرض الملفات الستاتيك اللي هي ملفات ال CSS وال JS والصور


//  ملف التحديث التلقائي اللي للأسف ما اشتغل معاي =================== 
//  ملف التحديث التلقائي اللي للأسف ما اشتغل معاي =================== 
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
// المراقبة: يمكنك إضافة مجلد views أيضاً هنا
liveReloadServer.watch(path.join(__dirname, 'public'));
const connectLiveReload = require("connect-livereload");
app.use(connectLiveReload());
// const connectLiveReload = require("connect-livereload");
// هذا الجزء يضمن التحديث التلقائي في أول مرة عند فتح المتصفح
liveReloadServer.server.once("connection", () => {
    setTimeout(() => {
        liveReloadServer.refresh("/");
    }, 100);
});
// نهاية ملف التحديث التلقائي اللي للأسف ما اشتغل معاي =================== 
// نهاية ملف التحديث التلقائي اللي للأسف ما اشتغل معاي =================== 



app.get('/', (req, res) => {
    res.render("index", {});
})
app.get('/user/add.html', (req, res) => {
    res.render("user/add");
})
app.get('/user/view.html', (req, res) => {
    res.render("user/view");
})
app.get('/user/edit.html', (req, res) => {
    res.render("user/edit");
})

// app.get('/user/add.html', (req, res) => {
//     res.render("user/add");
// })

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
