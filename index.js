const express = require("express")
const bodyParser = require("body-parser")
const conncetDB = require("./config/db")
const userModel = require("./model/user.model")
const routeUser = require("./routers/user_route")
const routeProduct = require("./routers/product_route")
const routeCategory = require("./routers/category_route")
const app = express()
require("dotenv").config()
conncetDB();
app.use(bodyParser.json())
app.use(express.json())
app.use("/users",routeUser)
app.use("/products",routeProduct)
app.use("/categories",routeCategory)

//Server
const port = process.env.PORT
app.listen(port,()=>{
    console.log("Server is running")
}
)
