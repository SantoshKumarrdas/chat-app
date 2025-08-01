import mongoose from "mongoose";


export const connectDB = async () =>{
    try {
        mongoose.connection.on('connected',()=>console.log('Database Connectd'));
        await mongoose.connect(`${process.env.MONGO_URI}/chat-website`)
    } catch (error) {
        console.log(error);
    }
}