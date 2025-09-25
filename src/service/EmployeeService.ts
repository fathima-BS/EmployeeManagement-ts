import EmployeeModel,{IEmployee } from "../model/EmployeeModel";

type EmployeeBody=Pick<IEmployee,"name"| "email" | "position" | "mobile">;

class EmployeeService{

    private validateEmployeeData(data:EmployeeBody):void{
        const { name, email, position, mobile } = data;
        if (!name || name.trim() === "") {
            throw new Error("Name is required");
        }
        if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
            throw new Error("Valid email is required");
        }
        if (!position || position.trim() === "") {
            throw new Error("Position is required");
        }
        if (!mobile || !/^\d{10}$/.test(mobile)) {
            throw new Error("Mobile number must be 10 digits");
        }
    }

    async getAllEmployee():Promise<IEmployee[]>{
        return await EmployeeModel.find().sort({createdAt:-1,updatedAt:-1})  
    }
    async getEmployeeById(id:string):Promise<IEmployee| null>{
        return await EmployeeModel.findById(id);
    }
    async createEmployee(data: EmployeeBody): Promise<IEmployee> {
        this.validateEmployeeData(data)
        const employee = new EmployeeModel(data);
        return await employee.save();
    }
    async updateEmployee(id: string, data: EmployeeBody): Promise<IEmployee | null> {
        this.validateEmployeeData(data)
        const employee = await EmployeeModel.findById(id);
        if (!employee) return null;
        employee.name = data.name;
        employee.email = data.email;
        employee.mobile = data.mobile;
        employee.position = data.position;
        await employee.save();
        return employee;
    }
    async deleteEmployee(id: string): Promise<IEmployee | null> {
        return await EmployeeModel.findByIdAndDelete(id);
    }
}


export default new EmployeeService()