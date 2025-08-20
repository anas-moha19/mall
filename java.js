function signup() {
  
//waxa uu inoo aqrinaa xogta aan soo galinay formka signupka

  const username = document.getElementById("username-signup").value;
  const password = document.getElementById("password-signup").value;

  if (username && password) {

    // waxaa lagu Kaydina user-ka gudaha localStorage
    
    let users = JSON.parse(localStorage.getItem("users")) || {};
    users[username] = password;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");
    location.href = "login.html"; 
  } else {
    alert("Fadlan buuxi username iyo password");
  }
}

function login() {

  //waxa uu inoo aqrinaa xogta aan soo galinay formka loginka

  const username = document.getElementById("username-login").value;
  const password = document.getElementById("password-login").value;

  let users = JSON.parse(localStorage.getItem("users")) || {};

  if (users[username] === password) {
    alert("Login successful!");
    location.href = "index.html"; 
  } else {
    alert("Username ama password khalad ah");
  }
}
function laam(){
  location.href = "login.html";
}