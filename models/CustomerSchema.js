const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const userSchema = new Schema({
    FirstName: String,
    LastName: String,
    Email: String,
    Telephone: String,
    Age: Number,
    Country: String,
    Gender: String,
});

const CustomerData = mongoose.model('CustomerData', userSchema);

module.exports = CustomerData;


//أكواد زيادة للتجربة فقط لا غير
//أكواد زيادة للتجربة فقط لا غير
//أكواد زيادة للتجربة فقط لا غير
// for (let i = 0; i < 10; i++) {
//     let nom = i + 1;
// };

