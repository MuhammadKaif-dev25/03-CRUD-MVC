import Product from "../Models/Products.js";

const getProductsController = async (req, res) => {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json({ message: "Error fetching products" });
    }
  };
  
  
  
  const saveProductsController = async (req, res) => {
    try{
      const newProductsField = req.body;
      const newProducts = new Product(newProductsField);
      await newProducts.save();
      res.status(201).json(newProducts);
    } catch {
     res.status(500).json({message : " Error creatin Product", error: error})
    }
  
  };
  
 const deleteProductsController =  async (req,res)=>{
    try{
      const {id} = req.params;
      const deletedProduct = await Product.findOneAndDelete({id});
      if(!deletedProduct){
        return res.status(404).send({message: "product not found"});
      }
      res.json({message: "product deleted successfully"})
    } catch (error) {
      res.status(500).json({message: "Error deleting product"})
    }
  };
  
  const updatedProductsController = async (req,res)=>{
    try{
      const {id} =req.params;
      const updatedProductFields = req.body;
      const updatedProduct = await Product.findOneAndUpdate(
        { id },
        updatedProductFields,
        { new: true },
      );
      if(!updatedProduct){
        return res.status(404).json({message: "Product not found"})
      }
      res.status(200).json(updatedProduct);
    } catch (error) {
      console.log(error);
      res.status(500).json({message: "Error updating product"})
    }
  }; 

  export{
    getProductsController,
    saveProductsController,
    updatedProductsController,
    deleteProductsController,
  };