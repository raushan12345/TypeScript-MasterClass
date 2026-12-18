const emp = {
    //Object literals
    id:101,
    name:"Raushan",
    printDetails: function(){
        console.log(this.id, this.name)
    }
}

emp.salary = 50000
console.log(emp)
emp.printDetails()