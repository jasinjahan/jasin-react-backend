const express = require("express");
const { createProduct } = require("../controllers/productControllers");
const router = express.Router();

router.route('/add').post(createProduct)


module.exports= router;

