// Registration Validation

document.getElementById("registerForm")?.addEventListener("submit", function(e){

e.preventDefault()

let name=document.getElementById("name").value.trim()
let email=document.getElementById("email").value.trim()
let mobile=document.getElementById("mobile").value.trim()
let password=document.getElementById("password").value
let confirmPassword=document.getElementById("confirmPassword").value
let error=document.getElementById("error")

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/
let mobilePattern=/^[0-9]{10}$/

if(name===""){
error.innerText="Full name is required"
return
}

if(!email.match(emailPattern)){
error.innerText="Enter valid email"
return
}

if(!mobile.match(mobilePattern)){
error.innerText="Mobile must be 10 digits"
return
}

if(password.length<6){
error.innerText="Password must be minimum 6 characters"
return
}

if(password!==confirmPassword){
error.innerText="Passwords do not match"
return
}

error.style.color="green"
error.innerText="Registration successful!"

})



// Login Validation

document.getElementById("loginForm")?.addEventListener("submit", function(e){

e.preventDefault()

let email=document.getElementById("loginEmail").value.trim()
let password=document.getElementById("loginPassword").value
let error=document.getElementById("loginError")

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/

if(!email.match(emailPattern)){
error.innerText="Enter valid email"
return
}

if(password.length<6){
error.innerText="Password must be at least 6 characters"
return
}

error.style.color="green"
error.innerText="Login successful!"

})