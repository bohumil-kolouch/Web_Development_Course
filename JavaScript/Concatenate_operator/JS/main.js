function mergingString() {
    // This function concatenates two strings and displays the result in the HTML element with id "Concatenate"
    var sentence = "I am learning"; // My variable
    sentence += " a lot from this course!" // Concatenation operator
    document.getElementById("Concatenate").innerHTML = sentence; // Display the result in the HTML element using document.getElementById
}