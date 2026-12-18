const calculateSalary = function(salary:number, bonus:number):number{
    const total = salary + bonus
    console.log(`Salary is ${total}`)
    return total
}

const result:Number = calculateSalary(4000,1000)
console.log(result)
console.log(calculateSalary(50000,1000))

//====================Asynchronous function => ====================
/*
const calculateSalary = (salary:number, bonus:number):number =>{
    const total = salary + bonus
    console.log(`Salary is ${total}`)
    return total
}

const result:Number = calculateSalary(4000,1000)
console.log(result)
console.log(calculateSalary(50000,1000))
*/
