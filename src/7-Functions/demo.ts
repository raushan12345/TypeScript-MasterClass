function calculateSalary(basicSalary:number, bonus:number):void {
    const totalSalary = basicSalary + bonus
    console.log(`Your salary is ${totalSalary}`)
}

calculateSalary(50000,10000)

//==========================================================================
function throwFailure(message: string): never{
    throw new Error(message)
}

try{
    throwFailure("Something went wrong!!")
}
catch(error:any){
    console.log(error.message)
}

//Optional parameter ?
function createEmp(name:string, department?:string){
    console.log("Created Employee")
    console.log(`Name ${name}`)
    if(department === undefined){
        console.log(`Department ${department}`)
    }
}

createEmp("Raushan")
createEmp("Raushan", "QA")

//Default value (browser = "FIREFOX")====================================
function launchBrowser(browser = "FIREFOX"){
    console.log(`Launching Browser ${browser}`)
}

launchBrowser("CHROME")
launchBrowser()

//========================================================================
function calculatetotal(...salaries: number[]) {
    const totalSalary = salaries.reduce((sum, salary) => sum + salary, 0)
    console.log(totalSalary)
}

calculatetotal(1000, 2000, 3000, 5000)













