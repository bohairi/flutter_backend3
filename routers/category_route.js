const express = require("express")
const route = express.Router()
const categoryModel = require("../model/category.model")

//get 
route.get("/", async (req,res)=>{
    const listCategory = await categoryModel.find()
    if(!listCategory){
        res.status(500).json({success : false,
            message : "there is no category"}
        )
    }
    else{
        res.status(201).json(listCategory)
    }
})

//post 
route.post("/",(req,res)=>{
    const newCatergory = new categoryModel({
        name : req.body.name,
        image : req.body.image
    })
    newCatergory.save().then((category) => {
        if(!category){
            res.status(500).json({
                message : "there is no data"
            })
        }
        else{
            res.status(201).json({
            message : "post done successfuly"})
        }
        
    }).catch((err)=> res.status(400).json({messageError : err.message}))
})

module.exports = route