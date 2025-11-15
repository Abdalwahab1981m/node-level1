
const CustomerData = require("../models/CustomerSchema");
var moment = require('moment'); // هذا السطر لفرمتت التاريخ التواريخ




const customer_index_get = (req, res) => {
    CustomerData.find().then((customers) => {
        res.render("index", { customers: customers, moment: moment });

    }).catch((err) => {
        console.log(err);
        res.render("index", { customers: [] }); //
    });
}


const customer_view_get = (req, res) => {
    CustomerData.findById(req.params.id).then((customer) => {
        res.render("user/view", { customer: customer, moment: moment });
    }).catch((err) => {
        console.log(err);
        res.status(500).send("Server error");
    });
}

const customer_edit_get = (req, res) => {
    CustomerData.findById(req.params.id)
        .then((customer) => {
            res.render("user/edit", { customer: customer, moment: moment });
        }).catch((err) => {
            console.log(err);
            res.status(500).send("Server error");
        });
}

const customer_delete = (req, res) => {
    // CustomerData.findByIdAndDelete(req.params.id)  هذه الدالة أيضا تستخدم للحذف عندما تريد أن تجلب جميع بيانات العنصر المحذوف لتستخدمها
    CustomerData.deleteOne({ _id: req.params.id }) // أما هذه فتحذف مباشرة دون جلب أي بيانات
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

}

const customer_put = (req, res) => {
    // CustomerData.findByIdAndUpdate(req.params.id, req.body) هذه الدالة تستخدم عندما تحتاج البيانات القديمة فتجلبها فتأتي بها من الريكوست الخاصة بالذن يعني الأقواس اللي بجوار الذن بعد الدالة 
    CustomerData.updateOne({ _id: req.params.id }, req.body)
        .then(() => {
            res.redirect("/")
        }).catch((error) => {
            console.log(error)
        })

}

const customer_search_post = (req, res) => {
    const srch = req.body.search.trim()//trim() تحذف المسافات 

    // CustomerData.find({ $or:[{'Age': { $gt: srch }}, {'Age': { $gt: srch }}]  })
    CustomerData.find({ $or: [{ FirstName: srch }, { LastName: srch }] })
        .then((result) => {
            res.render("user/search", { result: result, moment: moment });

        }).catch((error) => {
            console.log(error)
        })
}

const customer_add_get = (req, res) => {
    res.render("user/add");
}

const customer_post = (req, res) => {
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
}

module.exports = {
    customer_index_get,
    customer_view_get,
    customer_edit_get,
    customer_delete,
    customer_put,
    customer_search_post,
    customer_add_get,
    customer_post
}
