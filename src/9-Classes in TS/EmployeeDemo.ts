import { Employee } from "./Employee.js";

const empOne = new Employee(101,"Raushan",50000)
console.log(empOne)

empOne.printDetails()
console.log("Annual salary is ", empOne.calculateAnnualSalary())

const data = empOne.getId()
console.log(data)

empOne.setId(300) //300,"Raushan",50000
empOne.id =400 //400,"Raushan",50000
const x = empOne.id //400,"Raushan",50000

console.log(x) //400