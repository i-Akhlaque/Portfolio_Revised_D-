const current=JSON.parse(localStorage.getItem("currentUser"));

if(!current){
location.href="register.html";
}

const users=JSON.parse(localStorage.getItem("users"))||[];

welcome.innerHTML="Welcome, "+current.name;

email.innerHTML="📧 "+current.email;

created.innerHTML="Registered : "+current.createdAt;

last.innerHTML="Last Login : "+current.lastLogin;

users.innerHTML=users.length;

avatar.innerHTML=current.name
.split(" ")
.map(n=>n[0])
.join("")
.toUpperCase();

function logout(){

if(confirm("Logout now?")){

localStorage.removeItem("currentUser");

location.href="index.html";

}

}

function editProfile(){

const newName=prompt("Enter new name",current.name);

if(!newName)return;

current.name=newName;

const index=users.findIndex(u=>u.id===current.id);

users[index]=current;

localStorage.setItem("users",JSON.stringify(users));

localStorage.setItem("currentUser",JSON.stringify(current));

location.reload();

}

function deleteAccount(){

if(!confirm("Delete account permanently?"))
return;

const updated=users.filter(u=>u.id!==current.id);

localStorage.setItem("users",JSON.stringify(updated));

localStorage.removeItem("currentUser");

alert("Account Deleted");

location.href="index.html";

}

const themeBtn=document.getElementById("themeBtn");

const saved=localStorage.getItem("theme")||"dark";

if(saved==="light"){
document.body.classList.add("light");
}

themeBtn.onclick=()=>{

document.body.classList.toggle("light");

const mode=document.body.classList.contains("light")
?"light":"dark";

localStorage.setItem("theme",mode);

}