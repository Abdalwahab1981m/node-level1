const express = require('express')
const router = express.Router()
const CustomerData = require("../models/CustomerSchema");
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ



// تعريف الراوتس (المسارات) القت get ===================
// تعريف الراوتس (المسارات) القت get ===================

router.get('/', (req, res) => {
    CustomerData.find().then((customers) => {
        res.render("index", { customers: customers, moment: moment });

    }).catch((err) => {
        console.log(err);
        res.render("index", { customers: [] }); //
    });
})



// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
//فتحت نافذةعرض بيانات العميل مع ارسال البيانات لها  
router.get('/View/:id', (req, res) => {
    CustomerData.findById(req.params.id).then((customer) => {
        res.render("user/view", { customer: customer, moment: moment });
    }).catch((err) => {
        console.log(err);
        res.status(500).send("Server error");
    });
})

// فتحت نافذة تعديل العميل مع ارسال البيانات لها  
router.get('/edit/:id', (req, res) => {
    CustomerData.findById(req.params.id)
        .then((customer) => {
            res.render("user/edit", { customer: customer, moment: moment });
        }).catch((err) => {
            console.log(err);
            res.status(500).send("Server error");
        });
})


// حذف العميل 
router.delete('/delete/:id', (req, res) => {
    // CustomerData.findByIdAndDelete(req.params.id)  هذه الدالة أيضا تستخدم للحذف عندما تريد أن تجلب جميع بيانات العنصر المحذوف لتستخدمها
    CustomerData.deleteOne({ _id: req.params.id }) // أما هذه فتحذف مباشرة دون جلب أي بيانات
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

})

// تعديل العميل 
router.put('/edit/:id', (req, res) => {
    // CustomerData.findByIdAndUpdate(req.params.id, req.body) هذه الدالة تستخدم عندما تحتاج البيانات القديمة فتجلبها فتأتي بها من الريكوست الخاصة بالذن يعني الأقواس اللي بجوار الذن بعد الدالة 
    CustomerData.updateOne({ _id: req.params.id }, req.body)
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

})

// البحث
router.post('/search', (req, res) => {
    const srch = req.body.search.trim()//trim() تحذف المسافات 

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










module.exports = router
