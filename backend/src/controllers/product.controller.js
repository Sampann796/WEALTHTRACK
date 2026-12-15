const allProductTypes = require("../services/products.service");

const products = async(req,res,next) =>{
    try{
    const product = await allProductTypes();

    return res.status(200).json({
        messages: "All products fetched!!",
        products: product
    });
}catch(error){
    next(error);
}
};

module.exports = products;