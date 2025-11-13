const express = require('express');
const app = express()
const port = 3001
const mongoose = require('mongoose');
app.use(express.urlencoded({ extended: true }));// هذا السطر مهم جدا عشان يقدر يقرأ الداتا اللي جايه من الفورم فهو يحولها من شكل مشفر الى شكل مفهوم
const CustomerData = require("./models/CustomerSchema");
app.set('view engine', 'ejs'); // هذا السطر مهم جدا عشان يقدر يعرض ملفات ال EJS اللي هي ملفات HTML لكن يمكن تكتب فيها كود جافا سكريبت
app.use(express.static('public'));// هذا السطر مهم جدا عشان يقدر يعرض الملفات الستاتيك اللي هي ملفات ال CSS وال JS والصور
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ 
var methodOverride = require('method-override') // هذا السطر من أجل دالة الحذف من قاعدة البيانات
app.use(methodOverride('_method'))

//  ملف التحديث التلقائي  =================== 
//  ملف التحديث التلقائي  =================== 
const path = require("path");
const livereload = require("livereload");
const liveReloadServer = livereload.createServer();
// المراقبة: يمكنك إضافة مجلد views أيضاً هنا
liveReloadServer.watch(path.join(__dirname, 'public'));
const connectLiveReload = require("connect-livereload");
const { error } = require('console');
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
        res.render("index", { customers: customers, moment: moment });

    }).catch((err) => {
        console.log(err);
        res.render("index", { customers: [] }); //
    });
})

app.get('/user/add.html', (req, res) => {
    res.render("user/add");
})


// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
//فتحت نافذةعرض بيانات العميل مع ارسال البيانات لها  
app.get('/View/:id', (req, res) => {
    CustomerData.findById(req.params.id).then((customer) => {
        res.render("user/view", { customer: customer, moment: moment });
    }).catch((err) => {
        console.log(err);
        res.status(500).send("Server error");
    });
})

// فتحت نافذة تعديل العميل مع ارسال البيانات لها  
app.get('/edit/:id', (req, res) => {
    CustomerData.findById(req.params.id)
        .then((customer) => {
            res.render("user/edit", { customer: customer, moment: moment });
        }).catch((err) => {
            console.log(err);
            res.status(500).send("Server error");
        });
})


// حذف العميل 
app.delete('/delete/:id', (req, res) => {
    // CustomerData.findByIdAndDelete(req.params.id)  هذه الدالة أيضا تستخدم للحذف عندما تريد أن تجلب جميع بيانات العنصر المحذوف لتستخدمها
    CustomerData.deleteOne({ _id: req.params.id }) // أما هذه فتحذف مباشرة دون جلب أي بيانات
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

})

// تعديل العميل 
app.put('/edit/:id', (req, res) => {
    // CustomerData.findByIdAndUpdate(req.params.id, req.body) هذه الدالة تستخدم عندما تحتاج البيانات القديمة فتجلبها فتأتي بها من الريكوست الخاصة بالذن يعني الأقواس اللي بجوار الذن بعد الدالة 
    CustomerData.updateOne({ _id: req.params.id }, req.body)
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

})


// تعريف الراوتس (المسارات) البوست post ===================
// تعريف الراوتس (المسارات) البوست post ===================
app.post('/user/add.html', (req, res) => {
    // يوجد طريقة للحفظ هذه الأولى باستخدما الدالة save والثاني create
    // const customerData = new CustomerData({
    //     FirstName: req.body.FirstName,
    //     LastName: req.body.LastName,
    //     Email: req.body.Email,
    //     Telephone: req.body.Telephone,
    //     Age: req.body.Age,
    //     Country: req.body.Country,
    //     Gender: req.body.Gender,
    // });
    // customerData.save()
    CustomerData.create({
        FirstName: req.body.FirstName,
        LastName: req.body.LastName,
        Email: req.body.Email,
        Telephone: req.body.Telephone,
        Age: req.body.Age,
        Country: req.body.Country,
        Gender: req.body.Gender,
    })
        .then(() => {
            res.redirect('/');
        })
        .catch((err) => {
            console.log(err);
            res.render("user/add");
        });
});

// البحث
app.post('/search', (req, res) => {
    console.log("555555555555555555555")
    const srch = req.body.search.trim()//trim() تحذف المسافات 
    console.log(srch)

    // CustomerData.find({ $or:[{'Age': { $gt: srch }}, {'Age': { $gt: srch }}]  })
    CustomerData.find({ $or: [{ FirstName: srch }, { LastName: srch }] })
        .then((result) => {
            res.render("user/search", { result: result, moment: moment });

        }).catch((error) => {
            console.log(error)
        })
});

// تعريف الراوتس (المسارات) البوست post //نهاية// ===================
// تعريف الراوتس (المسارات) البوست post //نهاية// ===================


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
