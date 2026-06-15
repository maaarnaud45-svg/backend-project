import mongoose from "mongoose"

const productSchema =new mongoose.Schema({
    productName:{
        type:String,
        require:[true, "ugewandika ibyo wabonye neza"]
    },
    productprice:{
        type:Number,
        require:[true, "ugewandika ibyo wabonye neza"]

    },
    productDescription:{
        type:String,
        require:[true, "ugewandika ibyo wabonye neza"]


    }

})
const product=mongoose.model("product",productSchema)
export default product;