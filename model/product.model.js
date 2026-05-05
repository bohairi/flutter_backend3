const mongoose = require("mongoose")
const Category = require("./category.model")
const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    image : {
        type : String,
        required : true
    },
    images : [{type : String}],
    category : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true
    },
    numInStock : {
        type : Number,
        default : 0,
        min : 0,
        max : 300
    },
    price : {
        type : Number,
        default : 0
    },
    date : {
        type : Date,
        default : Date.now()
    }
})

const Product = mongoose.model("Product" , productSchema)
module.exports = Product