function validateForm(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    if(name==""){
        alert("name is required");
        return false;
    }
    if(email==""){
        alert("email is required");
        return false;
    }
    if(password.length<6){
        alert("password must be at least 6 characters");
        return false;
    }
    alert("Form submitted successfully!");
}