const express = require("express");
const app=express()
const mongoose = require("mongoose")
require("dotenv").config()
const cors = require("cors") 


const port = process.env.PORT


const corsOptions = {
  origin: "http://localhost:5173", // REPLACE THIS with your specific frontend URL
  optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
};
const productRouter = require("./routes/productRoutes")
const userRouter = require("./routes/userRoutes")
app.use(express.json())

app.use(cors(corsOptions))


app.use("/products",productRouter)
app.use("/users",userRouter)



async function main() {
    await mongoose.connect(process.env.MONGO_URL)
}

main()
    .then(()=>console.log("DB Connected..."))
    .catch(err=>console.log(err))




app.get('/', (req, res) => {
  try {
    res.status(200).json({"Status": "HelloWorld2222"})

  } catch (error) {
    res.status(404).json({error:error.message})
  }
})

app.listen(port,()=>{
    console.log(`Example app listening on port ${port}`)
})