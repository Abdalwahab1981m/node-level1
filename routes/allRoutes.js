const express = require('express')
const router = express.Router()
const CustomerData = require("../models/CustomerSchema");
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ
const UserControllers = require("../Controllers/CustomerControllers")

// تعريف الراوتس (المسارات) القت get ===================
// تعريف الراوتس (المسارات) القت get ===================
router.get('/', UserControllers.customer_index_get)

// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
// بداية الراوت اللي بيكون فيه برامتر أو متغير والذي مفروض يكون في الالأخييييييير حتى لا تحصل مشاكل 
//فتحت نافذةعرض بيانات العميل مع ارسال البيانات لها  
router.get('/View/:id', UserControllers.customer_view_get)

// فتحت نافذة تعديل العميل مع ارسال البيانات لها  
router.get('/edit/:id', UserControllers.customer_edit_get)


// حذف العميل 
router.delete('/delete/:id', UserControllers.customer_delete)

// تعديل العميل 
router.put('/edit/:id', UserControllers.customer_put)

// البحث
router.post('/search', UserControllers.customer_search_post);

// تعريف الراوتس (المسارات) البوست post //نهاية// ===================
// تعريف الراوتس (المسارات) البوست post //نهاية// ===================


module.exports = router
