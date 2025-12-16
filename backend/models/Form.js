const mongoose = require("mongoose");

const FormSchema = new mongoose.Schema({
    title: String,
    fields: Array,     // dynamic fields
    styles: Object,    // colors, fonts, layout
});

module.exports = mongoose.model("Form", FormSchema);
