const express = require("express")
const route = express.Router()
const userModel = require("../model/user.model")


route.post("/", (req,res)=>{
    const newuser =  new userModel({
        email : req.body.email,
        password : req.body.password
    })
    newuser.save.then((creatuser) => {
        if(!creatuser){
            res.status(500).json({message : "no users"})
        }
        res.status(201).json(creatuser)
    }).catch((err) =>{
        res.status(400).json({
            message : "error"
        })
    })

})

route.get("/" , async (req,res)=>{
    const listUsers = await userModel.find()
    if(!listUsers){
        res.status(500).json({
            message : "no users"
        })
    }
    res.send(listUsers)
})

module.exports = route

