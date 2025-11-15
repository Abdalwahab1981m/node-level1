const express = require('express')
const router = express.Router()
const CustomerData = require("../models/CustomerSchema");
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ
const UserControllers = require("../Controllers/CustomerControllers")





router.get('', UserControllers.customer_add_get)


// تعريف الراوتس (المسارات) البوست post ===================
// تعريف الراوتس (المسارات) البوست post ===================
router.post('', UserControllers.customer_post);






module.exports = router
