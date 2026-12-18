import { errors } from "@playwright/test"

function login(){
    //async code ---->Promise
    const promise = new Promise((resolve, reject) =>{
        setTimeout(() =>{
            console.log("Trying login successful")
            //resolve("LOGIN successful")
            reject("LOGIN failed")
        }, 5000)
    })

    return promise
}

//login().then((result) => console.log(result))
//.catch(error => console.log(error))

let result;
try{
    result = await login()
    console.log(result)
}
catch(error){
    console.log(error)
}