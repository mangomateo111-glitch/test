const display = document.getElementById("display");

function adjustFontSize() {
    // Create a temporary element to measure text width
    const measure = document.createElement('span');
    measure.style.visibility = 'hidden';
    measure.style.position = 'absolute';
    measure.style.whiteSpace = 'nowrap';
    measure.style.fontSize = '5rem';
    measure.style.fontFamily = getComputedStyle(display).fontFamily;
    measure.textContent = display.value || '0';
    document.body.appendChild(measure);
    
    // Get the actual width available in the display (minus padding)
    const displayWidth = display.offsetWidth - 40; // 40px total padding (20px each side)
    const textWidth = measure.offsetWidth;
    
    // Remove the measuring element
    document.body.removeChild(measure);
    
    // Calculate the appropriate font size
    let newFontSize = 5; // Base size in rem
    if (textWidth > displayWidth) {
        // Scale down proportionally, with a minimum of 1.5rem
        newFontSize = Math.max(1.5, (displayWidth / textWidth) * 5);
    }
    
    display.style.fontSize = newFontSize + 'rem';
}

function appendToDisplay(input) {
    display.value += input;
    adjustFontSize();
}

function clearDisplay() {
    display.value = "";
    adjustFontSize();
}

function calculate() {
    try {
        display.value = eval(display.value);
        adjustFontSize();
    } catch (error) {
        display.value = "Error";
        adjustFontSize();
    }
}

// Initial font size adjustment
adjustFontSize();
