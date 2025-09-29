import mogoose from "mongoose";

const connectDB=async ()=>{
   mogoose.connection.on('connected',()=>console.log("Database Connected")); //event+callback
  await mogoose.connect(`${process.env.MONGODB_URI}/mern-auth`);
};

export default connectDB;