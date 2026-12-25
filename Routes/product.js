import express from "express";
import{
    deleteProductsController,
    getProductsController,
    saveProductsController,
    updatedProductsController,
} from "../Controllers/product.js"

const router = express.Router();

router.get("/",getProductsController)
router.post("/",saveProductsController)
router.put("/:id",updatedProductsController)
router.delete("/:id",deleteProductsController)

export default router;