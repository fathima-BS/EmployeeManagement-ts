import express from 'express';
import mongoose from 'mongoose';
import router from './src/routes/EmployeeRoutes';

const app=express()
app.use(express.json())

const MONGO_URL="mongodb://127.0.0.1:27017";
mongoose.connect(MONGO_URL,{
    dbName:"typescript-app"
}).then(()=>{
    console.log('mongodb connected successfully');
}).catch((error)=>{
    console.log(error);  
})
app.use('/',router)
app.listen(5000,()=>{
    console.log('Server is running on port 5000');  
})
