async function demo():Promise<string> {
    return "Hello"
}

const result: string = await demo()
console.log(result)

async function getUserName():Promise<string>{
    return "Raushan"
}

async function getUserId():Promise<number>{
    return 101
}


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

const emp1Data = await getEmployee()
console.log(emp1Data)

//====================async await with array handling===================

async function getAllEmployee(): Promise<Employee[]> {

    const emp: Employee[] = [
        {
            name: "Raushan",
            role: "SDET",
            id: 101
        },
        {
            name: "Gautam",
            role: "QA",
            id: 102
        },
        {
            name: "Ujjawal",
            role: "DEV",
            id: 103
        }
    ];

    return emp; // Automatically wrapped in a resolved Promise
}
const empData:Employee = await getEmployee()
console.log(empData)

const empArray:Employee[] = await getAllEmployee()
console.log(empArray)

