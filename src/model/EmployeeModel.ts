import mongoose from "mongoose";
import { Document } from "mongoose";

export interface IEmployee extends Document{
    name:string;
    email:string;
    position:string;
    mobile:string;
}

const EmployeeSchema= new mongoose.Schema<IEmployee>({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    position:{
        type:String,
        required:true
    },
    mobile:{
        type:String,
        required:true
    }
},{
    timestamps:true
})

const EmployeeModel=mongoose.model<IEmployee>('Employee',EmployeeSchema);
export default EmployeeModel;