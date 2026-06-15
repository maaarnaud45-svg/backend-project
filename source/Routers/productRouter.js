import { Router } from "express"
import{ createproduct, deleteproduct, Get }from "../controller/productcontroller.js";

const productrouter=Router();

productrouter.post("/create-product",createproduct)
productrouter.delete("/delete-product/:id",deleteproduct)
productrouter.get("/get-product/:id",Get)
export default productrouter;

