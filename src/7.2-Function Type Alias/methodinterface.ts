interface EmployeeService {
    getEmployee(id:number) :string,
}

const employeeServicew:EmployeeService ={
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
    }
}

const result = employeeServicew.getEmployee(2000)
console.log(result)