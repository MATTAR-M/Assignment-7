import userModel from "../../Models/user.model.js"



export const createUser=async(req,res,next)=>{
   try{
    const user = new userModel(req.body)
    await user.save()
    res.status(201).json({message:`User has been created successfully`,user}) 
   }
   catch(error){
    res.status(500).json({message:`error ${error.message }`,stack : error.stack})
   }
}