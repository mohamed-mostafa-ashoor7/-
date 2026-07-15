console.log("JavaScript is connected");
let birthyearInput = document.getElementById("birthYear");
let button = document.getElementById("calculateBtn");
let result = document.getElementById("result");

button.addEventListener("click", function(){
    let birthYear = birthyearInput.value;
    if (birthYear === ""){
        result.textContent = "Please inter your birth year";
        return;
    }
    let age = 2026 - birthYear;
    result.textContent = "Your Age is" + age; 
})