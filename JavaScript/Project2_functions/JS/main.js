// Show alerts
alert("Pitman Java Script Learning");     // Pop-up message using alert
window.alert("Project 2 - functions");    // Another way to show alert

function My_First_Function() {
    var str = "PitMan Training ";
    document.getElementById("Button_Text").innerHTML = str;
}

function mergingString() {
    // This function concatenates two strings and displays the result in the HTML element with id "Concatenate"
    var sentence = "I am learning"; // My variable
    sentence += " a lot from this course!" // Concatenation operator
    document.getElementById("Concatenate").innerHTML = sentence; // Display the result in the HTML element using document.getElementById
}