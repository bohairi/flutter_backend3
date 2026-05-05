const express = require("express")
const route = express.Router()
const Product = require("../model/product.model")
const Category = require("../model/category.model")

//get
route.get("/", async (req,res)=>{
    const productList = await Product.find()
    if(!productList){
        res.status(500).json({
            success : false,
            message : "there is no product"
        })
    }
    else{
        res.status(201).send(productList)
    }
})

//get by id 
route.get("/:id", async (req,res)=>{
    const id = req.params.id
    const product = await Product.findById(id)
    if(!product){
        res.status(400).json({
            success : false,
            message : "there no product"
        })
    }
    else{
        res.send(product)
    }
})

//delete
route.delete("/:id",async (req,res)=>{
    const id = req.params.id
    const product = await Product.findByIdAndDelete(id)
    if(!product){
        res.status(400).json({
            success : false,
            message : "there no product"
        })
    }
    else{
        res.status(200).json({
            success : true,
            message : "product deleted"
        })
    }
})

//put
route.put("/:id", async (req,res)=>{
    const id = req.params.id
    const product = await Product.findByIdAndUpdate(id,{
        name : req.body.name,
        description : req.body.description,
        image : req.body.image,
        images : req.body.images,
        category : req.body.category
    })
     if(!product){
        res.status(400).json({
            success : false,
            message : "there no product"
        })
    }
    else{
        res.status(200).json({
            success : true,
            message : "product updated"
        })
    }
})

//post
route.post("/", (req,res)=>{
    const newProduct = new Product({
        name : req.body.name,
        description : req.body.description,
        image : req.body.image,
        images : req.body.images,
        category : req.body.category
    })
    newProduct.save().then((product) => {
        if(!product){
            res.status(500).json({
                success : false,
                message : "post not successful"
            })
        }
        else{
            res.status(201).json({
                success : true,
                message : "post had been successful"
            })
        }
    }).catch((err) => res.status(400).json({error : err}))
})

module.exports = route