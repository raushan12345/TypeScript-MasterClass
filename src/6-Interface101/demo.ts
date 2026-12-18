/*
interface Person {
    readonly id:number,
    name:string,
    contactNumber:string,
    alternate_ContactNumber?:string,
    age: number
}

const person:Person = {
    id:101,
    name:"Raushan",
    contactNumber:"8285815213",
    age:34
}

console.log(person)

//=================Type Aliasing=============================

type cityNames = "PUNE" | "MUMBAI"

type address = {
    line1: string,
    line2: string,
    city: cityNames,
    pincode: string
}

type empData = {
    name: string,
    address: address
}

const e1: empData = {
    name: "Jatin",
    address: {
        city: "MUMBAI",
        line1: "ABC Apartment",
        line2: "ABC Road",
        pincode: "411000"
    }
}

console.log(e1)

//======================== Nested Interface===========================
type cityName = "Mumbai" | "Pune"

interface Address {
    city:cityName,
    pincode:String
}

interface Employee {
    name:String,
    address:Address
}

const e2: Employee = {
    name:"Raushan",
    address:{city:"Mumbai", pincode:"122324"}
}

console.log(e2)



type cityNames = "PUNE" | "MUMBAI"

type address = {
    line1: string,
    line2: string,
    city: cityNames,
    pincode: string
}

type empData = {
    name: string,
    address: address
}

const e1: empData = {
    name: "Jatin",
    address: {
        city: "MUMBAI",
        line1: "ABC Apartment",
        line2: "ABC Road",
        pincode: "411000"
    }
}

console.log(e1)

*///////////////

//===========================Array of Objects==========================
/*
type Role = "DEV" | "QA" | "MANAGER" | "INTERN"

interface Employee {
    name: string,
    salary: number,
    role: Role
}

// Array of Object [ Array of employees]
/*
const empData: Employee[] = [
    { name: 'Jatin', salary: 100000, role: "DEV" },
    { name: 'Raj', salary: 120000, role: "QA" },
    { name: 'Amit', salary: 65000, role: "INTERN" },
    { name: 'Rohit', salary: 80000, role: "MANAGER" },
]

empData.forEach(emp => console.log(emp))
*/

//========================Extend Keywords===============================
type Department = "IT" | "SALES" | "BACKED TEAM"

interface Employee {
    id: number,
    name: string,
    department: Department
}

interface AutomationEngineer extends Employee {
    automationTools: string[],
    programmingLanguages: string[]
}

interface SaleTeam extends Employee {
    salesData: number,
    budget: number
}

const engineer: AutomationEngineer = {
    id: 101,
    name: "Jatin",
    department: "IT",
    automationTools: ["Jenkins", "Docker", "github Actions"],
    programmingLanguages: ["Java", "JS", "TS", "Python"]
}

const saleEmp: SaleTeam = {
    id: 502,
    name: "Uday",
    department: "SALES",
    salesData: 1000,
    budget: 50000
}

console.log(engineer)
console.log(saleEmp)


