// JS ---> SYNC --> one statement!! --> code on single thread

function login() {
    return "LOGIN SUCCESSFUL"
}

function getUserDetail() {
    return "USER DETAILS"
}

console.log(login())
console.log(getUserDetail())
console.log("Program completed!!")