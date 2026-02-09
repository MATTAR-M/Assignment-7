import mongoose from "mongoose";

const authorSchema = new mongoose.Schema({
    name:{
        type : "String",
    },
    nationality : {
        type:String
    }
})


const authorModel = mongoose.models.author || mongoose.model("author",authorSchema);
export default authorModel