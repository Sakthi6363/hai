const API = "http://3.110.87.221:5000/api";


function register(){

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;


fetch(API + "/register",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
name,
email,
password
})

})

.then(res=>res.json())

.then(data=>{

alert(data.message);

if(data.message=="Register success"){
    window.location="login.html";
}

});


}




function login(){

const email=document.getElementById("email").value;
const password=document.getElementById("password").value;


fetch(API+"/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

})

.then(res=>res.json())

.then(data=>{


alert(data.message);


if(data.message=="Login success"){

localStorage.setItem("login","true");

window.location="home.html";

}


});


}




function logout(){

localStorage.removeItem("login");

window.location="login.html";

}