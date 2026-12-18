// signature of the function
function add(n1:number, n2:number):number;
function add(s1:string, s2:string):string;

//Implementation
function add(a:number|string, b:number|string): number|string|never {
    if(typeof a ==="number" && typeof b=== "number"){
        return a+b
    }
    else if(typeof a==="string" && typeof b==="string"){
        return a+b
    }
    else{
        throw new Error("Invalid parameter type")
    }
}

const total:number = add(10,20)
const result:string = add("Raushan","Kumar")

console.log(total)
console.log(result)