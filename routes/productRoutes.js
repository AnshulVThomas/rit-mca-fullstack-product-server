const express  = require("express")
const Product  = require("../models/product")
const mongoose = require("mongoose")
const router = express.Router()



router.get("/",async ( req,res)=>{
    try {
        const products = await Product.find()
        res.status(200).json({message:"Product details recieved",
            data:products
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({error:error.message})
    }
})

router.get("/:id",async ( req,res)=>{
    try {
        const { id } = req.params; // Get the ID from the URL

        
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid ID format" });
        }

       
        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.status(200).json({
            message: "Product details received",
            data: product
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        
        const newProduct = new Product(req.body);
        
        
        const savedProduct = await newProduct.save();

        res.status(201).json({
            message: "Data inserted successfully!",
            data: savedProduct
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router