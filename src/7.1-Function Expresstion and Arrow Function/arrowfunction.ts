const example1 = function() {
    console.log("Hello")
}

const exampleWithArrowFunction = ():void => console.log("Hello")

const example2 = function(name:string) {
    console.log(`Hello ${name}`)
}

const example2WithArrowFunction = (name:string):void => console.log(`Hello ${name}`)

const example3 = function(input:number): number {
    return input*10
}

const example3WithArrowFunction = (input:number):number => input*10 

const data = example3(10)
console.log(data)










