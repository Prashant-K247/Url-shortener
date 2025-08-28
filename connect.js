import mongoose from "mongoose";

async function connectmongodb(url){
    return mongoose.connect(url);
}
export default(connectmongodb)
