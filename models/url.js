import mongoose from "mongoose";

const schema = new mongoose.Schema(
    {
        shortId:{
            type:String,
            required:true,
            unique:true,
        },
        redirecturl:{
            type:String,
            required:true,
        },
        visithistory:[{timestamps:{type:Number}}],

    },
    {timestamps:true},
) 
const URL = mongoose.model('url',schema);
export default(URL)