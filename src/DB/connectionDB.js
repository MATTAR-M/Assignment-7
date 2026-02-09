import mongoose from "mongoose";

export const checkConnection = async ()=>{
    await mongoose.connect("mongodb://127.0.0.1:27017/MongoApp",{serverSelectionTimeoutMS:5000})
    .then(()=>{
        console.log("DB connected succsessfuly")
    })
    .catch((error)=>{
        console.log("DB connection failed", error)
    })
}

export default checkConnection