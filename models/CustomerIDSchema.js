

// هذا الملف زيادة لحين الحاجة إليه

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

