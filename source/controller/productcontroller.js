import product from "../model/Productmodel.js"

export  const createproduct=async(req,res)=>{
   
    try {
         const {productName,productprice,productDescription}=req.body
    const newproduct =await product.create(req.body)
    return res.status(201).json({status:201,message:"product create sucessfully",newproduct})

        
    
    } catch (error) {
         return res.status(500).json({status:500,message:"eror.message"})
        
    }
    
}
export  const deleteproduct= async(req,res)=>{
    

    try {
        const{id}=req.params
    const deleteproduct= await product.findByIdAndDelete(id)
    return res.status(201).json({status:201,massage:"product deleted secussfuly",deleteproduct})
        
    } catch (error) {

       return res.status(500).json({status:500,massage:error.massage})  
    }

}
export const Get=async(req,res)=>{

    try {
        const{id}=req.params
        const getProduct=await product.findById(id)
        return res.status(201).json({status:201,massage:"product get secussfuly",getProduct})
    } catch (error) {
        return res.status(500).json({status:500,message:error.message})
    }
}