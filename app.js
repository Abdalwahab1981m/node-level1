const express = require('express');
const app = express()
const port = 3001
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));// هذا السطر مهم جدا عشان يقدر يقرأ الداتا اللي جايه من الفورم فهو يحولها من شكل مشفر الى شكل مفهوم
const CustomerData = require("./models/CustomerSchema");
app.set('view engine', 'ejs'); // هذا السطر مهم جدا عشان يقدر يعرض ملفات ال EJS اللي هي ملفات HTML لكن يمكن تكتب فيها كود جافا سكريبت
app.use(express.static('public'));// هذا السطر مهم جدا عشان يقدر يعرض الملفات الستاتيك اللي هي ملفات ال CSS وال JS والصور


//  ملف التحديث التلقائي  =================== 
//  ملف التحديث التلقائي  =================== 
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
// نهاية ملف التحديث التلقائي  =================== 
// نهاية ملف التحديث التلقائي  =================== 




// تعريف الراوتس (المسارات) القت get ===================
// تعريف الراوتس (المسارات) القت get ===================

app.get('/', (req, res) => {
    CustomerData.find().then((customers) => {
        res.render("index", { customers: customers });
    }).catch((err) => {
        console.log(err);
        res.render("index", { customers: [] }); //
    });
})





// السطر الثاني هو التجربة =====================
// السطر الثاني هو التجربة =====================
// السطر الثاني هو التجربة =====================
// السطر الثاني هو التجربة =====================




// href="./user/View/690f48ed596acdf26bdf2da5"

app.get('/user/:id', (req, res) => {
    CustomerData.findById(req.params.id).then((customer) => {
        res.render("user/view", { customer: customer });
    }).catch((err) => {
        console.log(err);
        res.status(500).send("Server error");
    });

    // console.log(req.params.id);
    // res.render("user/view");
})





// app.get('/user/view.html', (req, res) => {
//     res.render("user/view");
// })





app.get('/user/add.html', (req, res) => {
    res.render("user/add");
})

app.get('/user/edit.html', (req, res) => {
    res.render("user/edit");
})
// تعريف الراوتس (المسارات) القت get  //نهاية// ===================
// تعريف الراوتس (المسارات) القت get  //نهاية// ===================



// تعريف الراوتس (المسارات) البوست post ===================
// تعريف الراوتس (المسارات) البوست post ===================
app.post('/user/add.html', (req, res) => {
    const customerData = new CustomerData({
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        Email: req.body.Email,
        Telephone: req.body.Telephone,
        Age: req.body.Age,
        Country: req.body.Country,
        Gender: req.body.Gender,
    });
    customerData.save()
        .then(() => {
            res.redirect('/');
        })
        .catch((err) => {
            console.log(err);
            res.render("user/add");
        });
});

// تعريف الراوتس (المسارات) البوست post //نهاية// ===================
// تعريف الراوتس (المسارات) البوست post //نهاية// ===================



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
