import express ,{Request,Response} from "express";
import EmployeeModel ,{IEmployee} from "../model/EmployeeModel";
import EmployeeService from "../service/EmployeeService"

interface EmployeeParams{
    id:string
}
type EmployeeBody=Pick<IEmployee,"name"| "email" | "position" | "mobile">;

interface responses{
    message?:string;
    data?:IEmployee| IEmployee[];
    error?: any; 
}

class EmployeeController{
    
    getAllEmployee=async(request:Request,response:Response<responses>)=>{
        try {
            const employees=await EmployeeService.getAllEmployee();
            return response.status(200).json({data:employees})
        } catch (error) {
            return response.status(500).json({ message: "Server Error", error });
        }
    }
    getEmployee=async(request:Request<EmployeeParams,any,any>,response:Response<responses>)=>{
        try {
            const id=request.params.id;
            const employee=await EmployeeService.getEmployeeById(id)
            if(!employee){
                return response.status(404).json({message:"Employee not found"})
            }
            return response.status(200).json({data:employee})
        } catch (error) {
            return response.status(500).json({ message: "Server Error", error });
        }
    }
    createEmployee=async(request:Request<any,any,EmployeeBody>,response:Response<responses>)=>{
        try {
            const employee=await EmployeeService.createEmployee(request.body)
            return response.status(201).json({message:"Created Employee Successfully",data:employee})
        } catch (error:any) {
            if (error instanceof Error) {
                return response.status(400).json({ message: error.message });
            }
            return response.status(500).json({ message: "Server Error", error });
        }
    }
    updateEmployee=async(request:Request<EmployeeParams,any,EmployeeBody>,response:Response<responses>)=>{
        try {
            const id=request.params.id;
            const {name,email,mobile,position}=request.body;
            const employee=await EmployeeService.updateEmployee(id,{name,email,mobile,position})
            if(!employee){
                return response.status(404).json({message:"Employee not found"})
            }
            return response.status(200).json({ message: "Updated Employee Successfully", data: employee });
        } catch (error:unknown) {
            if (error instanceof Error) {
                return response.status(400).json({ message: error.message });
            }
            return response.status(500).json({ message: "Server Error", error });
        }
    }
    deleteEmployee=async(request:Request<EmployeeParams,any,any>,response:Response<responses>)=>{
        try {
            const id=request.params.id;
            const deletedEmployee=await EmployeeService.deleteEmployee(id)
            if (!deletedEmployee) {
            return response.status(404).json({ message: "Employee not found" });
            }
            return response.status(200).json({message:"Deleted Employee Suceesfully",data:deletedEmployee})
        } catch (error) {
            return response.status(500).json({ message: "Server Error", error });
        }
    }
}
export default new EmployeeController();