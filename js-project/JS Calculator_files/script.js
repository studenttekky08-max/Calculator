let screen = document.getElementById("screen");

// Append characters to the screen
function display(value) {
    screen.value += value;
}

// Clear the entire screen
function clearScreen() {
    screen.value = "";
}

// Remove the last character
function backspace() {
    screen.value = screen.value.slice(0, -1);
}

// The "Magic" - calculating the result
function calculate() {
    try {
        // eval() takes the string (e.g., "2+2") and solves it
        screen.value = eval(screen.value);
    } catch (error) {
        alert("Invalid Input");
        clearScreen();
    }
}