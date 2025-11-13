const express = require('express')
const router = express.Router()
const CustomerData = require("../models/CustomerSchema");
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ




router.get('', (req, res) => {
    res.render("user/add");
})


// تعريف الراوتس (المسارات) البوست post ===================
// تعريف الراوتس (المسارات) البوست post ===================
router.post('', (req, res) => {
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






module.exports = router
