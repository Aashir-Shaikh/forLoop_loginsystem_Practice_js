var userName = ["Aashir", "Bilal", "Anas", "Kashif"];
var userEmail = ["Aashir@gmail.com", "Bilal@gmail.com", "Anas@gmail.com", "Kashif@gmail.com"];
var userPasswords = ["123", "456", "678", "876"]
var get_name = prompt("Enter your name here..!");
var get_email = prompt("Enter your email here..!");
var get_password = prompt("Enter your password");
for (a = 0; a <= userName.length; a++){
if(get_name == userName[a] && get_email == userEmail[a] && get_password == userPasswords[a]){
   alert("login sucessfully")
   break;
} else if (get_name != userName[a]){
   alert("User not found")
} else if (get_email != userEmail[a]){
   alert("Email not Found")
} else if(get_password != userPasswords[a]){
   alert("Login Failed")
}
}