//Custom types!!  -- Type Alias
type name = string
const data:name = "Raushan"
 
type Calculator = (a:number, b:number) => number

const addition = (n1:number, n2:number):number => n1+n2

const add:Calculator = (n1,n2) => n1+n2

const result = add(10,30)
console.log(result)