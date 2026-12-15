interface Employee{
    name:string,
    role:string,
    id:number
}

async function getEmployee():Promise<Employee> {
    const emp:Employee = {
        name:"Raushan",
        role:"SDET",
        id:101
    }
    return emp //PROMISE RESOLVED
}

const empData = await getEmployee()
console.log(empData)