function toPounds(kilograms) {
    return kilograms * 2.20462;
}

function convertWeight() {
       const input = document.getElementById("kginput").value;
       const  kilograms  = input.trim();
       
       if (kilograms === "") {
                 document.getElementById("Weightresult").innerHTML = "Please enter a value.";
                 return;
       }

       if (isNaN(kilograms)) {
                 document.getElementById("Weightresult").innerHTML = "Please enter a valid number.";
                 return;
       }

       const pounds = toPounds(parseFloat(kilograms));
       document.getElementById("Weightresult").innerHTML = pounds.toFixed(2) + " lbs";
}

document.getElementById("convertWeight").addEventListener("click", convertWeight);
