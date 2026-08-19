function toCelsius(fahrenheit) {
       return (fahrenheit - 32) * 5 / 9;
}

function convert() {
       const input = document.getElementById("Finput");
       const result = document.getElementById("result");
       const fahrenheit = Number(input.value.trim());

       if (input.value.trim() === "") {
              result.textContent = "Please enter a value.";
              return;
       }

       if (!Number.isFinite(fahrenheit)) {
              result.textContent = "Please enter a valid number.";
              return;
       }

       const celsius = toCelsius(fahrenheit);
       result.textContent = fahrenheit + "°F is equal to " + celsius.toFixed(2) + "°C.";
}