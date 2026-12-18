interface EmployeeService {
    getEmployee(id:number) :string,
    deleteEmployee(id:number) :boolean
}

const employeeService:EmployeeService ={
    getEmployee(id){
        if(id===101){
            return "Emp info: Name is Raushan"
        }
        else if(id===202){
            return "Emp info: Nmae is Raj"
        }

        else{
            return "EMP NOT FOUND!"
        }
    },

    deleteEmployee(id){
        if(id === 101){
            console.log("Employee deleted successfully")
            return true
        }

        else{
            console.log("Employee not found")
            return false
        }
    }

}

const result = employeeService.getEmployee(2000)
console.log(result)

const result2 = employeeService.deleteEmployee(101)
console.log(result2)

const result3 = employeeService.deleteEmployee(1011)
console.log(result3)
