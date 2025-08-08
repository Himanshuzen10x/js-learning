function greetuser(){
    let Name = prompt("Enter your name:");
    let message = "Hello, " + Name + "! Welcome to our website. We hope you have a great experience!";
    document.getElementById("greetmessage").innerHTML = message;
}
