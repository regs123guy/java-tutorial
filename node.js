function toCentimeters(inches) {
       return inches * 2.54;
}

function convertLength() {
       const input = document.getElementById("incheinput").value;
       const inches = input.trim();

       if (inches === "") {
           document.getElementById("Lengthresult").innerHTML = "Please enter a value.";
           return;       
       }

       if (isNaN(inches)) {
           document.getElementById("Lengthresult").innerHTML = "Please enter a valid number.";
           return;
       }

       const centimeters = toCentimeters(parseFloat(inches));
       document.getElementById("Lengthresult").innerHTML = centimeters.toFixed(2) + " cm";
}

document.getElementById("convertLength").addEventListener("click", convertLength);
