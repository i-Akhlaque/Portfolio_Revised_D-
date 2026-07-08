const users=JSON.parse(localStorage.getItem("users"))||[];

const registerForm=document.getElementById("registerForm");
const loginForm=document.getElementById("loginForm");

const registerTab=document.getElementById("registerTab");
const loginTab=document.getElementById("loginTab");

if(location.search.includes("login")){
switchLogin();
}

registerTab.onclick=()=>{
registerForm.classList.remove("hide");
loginForm.classList.add("hide");
registerTab.classList.add("active");
loginTab.classList.remove("active");
}

loginTab.onclick=switchLogin;

function switchLogin(){
loginForm.classList.remove("hide");
registerForm.classList.add("hide");
loginTab.classList.add("active");
registerTab.classList.remove("active");
}

function toast(msg){

const t=document.getElementById("toast");

t.innerText=msg;

t.style.display="block";

setTimeout(()=>{
t.style.display="none";
},2500);

}

function toggle(id,e){

const input=document.getElementById(id);

if(input.type==="password"){
input.type="text";
e.innerHTML="🙈";
}else{
input.type="password";
e.innerHTML="👁";
}

}

const pass=document.getElementById("password");

if(pass){

pass.oninput=()=>{

const bar=document.getElementById("bar");

const box=document.getElementById("strength");

box.style.display="block";

let score=0;

const p=pass.value;

if(p.length>=8)score++;

if(/[A-Z]/.test(p))score++;

if(/[0-9]/.test(p))score++;

if(/[!@#$%^&*]/.test(p))score++;

bar.style.width=(score*25)+"%";

const colors=["red","orange","gold","lime"];

bar.style.background=colors[score-1]||"red";

}

}

registerForm?.addEventListener("submit",e=>{

e.preventDefault();

const name=name.value.trim();

const email=email.value.trim();

const password=pass.value;

const confirm=confirm.value;

if(name.length<3)
return toast("Name too short");

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailRegex.test(email))
return toast("Invalid Email");

const strong=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

if(!strong.test(password))
return toast("Weak Password");

if(password!==confirm)
return toast("Passwords don't match");

if(users.find(u=>u.email===email))
return toast("Email already exists");

users.push({

id:Date.now(),

name,

email,

password,

createdAt:new Date().toLocaleString(),

lastLogin:"Never"

});

localStorage.setItem("users",JSON.stringify(users));

toast("Registration Successful");

setTimeout(switchLogin,1000);

});

loginForm?.addEventListener("submit",e=>{

e.preventDefault();

const email=loginEmail.value.trim();

const password=loginPassword.value;

const user=users.find(u=>u.email===email);

if(!user)
return toast("User not found");

if(user.password!==password)
return toast("Incorrect Password");

user.lastLogin=new Date().toLocaleString();

localStorage.setItem("users",JSON.stringify(users));

localStorage.setItem("currentUser",JSON.stringify(user));

location.href="dashboard.html";

});