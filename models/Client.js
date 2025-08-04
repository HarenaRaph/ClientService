const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    name: { type: String, required: true },
    firstname: { type: String, required: true },
    society: { type: String, required: true },
    email: { type: String, required: true },
    phoneNumber: { type: Number, required: true}
})

module.exports = mongoose.model('Client', clientSchema);