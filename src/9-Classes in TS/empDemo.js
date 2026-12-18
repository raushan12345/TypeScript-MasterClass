import { Employee } from "./emp.js";

const empOne = new Employee(101,"Raushan",50000)
console.log(empOne)

empOne.printDetails()

const empTwo = new Employee(201,"Gautam",60000)
//empTwo.city = "Pune"
console.log(empTwo)

empTwo.printDetails()

const empThree = new Employee("111","Raj","forty thousand")
console.log(empThree)

empTwo.printDetails()