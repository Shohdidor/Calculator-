let display = document.querySelector(".display");

let res = [ '+', '-', '*', '/', '.', '(', ')'];


function Click(value) {
    let lastChar = display.value.at(-1)

    if (display.value === "0" && !res.includes(value) && value !== ")") {
        display.value = value;
    } 
    else {
        
        if (res.includes(lastChar) && res.includes(value)) {
            return; 
        }
        
        if (value === '.') {
        let parts = display.value.split(/[\+\-\*\/]/);
        let currentNumber = parts[parts.length - 1];
        
        if (currentNumber.includes('.')) {
            return;
        }
        
        if (currentNumber === '' || res.includes(lastChar)) {
            display.value += '0.';
            return;
        }
        }
        
        
        if ( display.value == res.includes ( value ) ) {
            return;
        }
        
        display.value += value;
    }
    

    console.log(res[4].includes ( display . value ));
    
            if ( res[4].includes ( display . value )) {
                display.value
        }
        console.log(display.value);
        
}

function Calculate () {
    if (true) {
        display.value = eval(display.value)
    }
    else {
        alert("Error")
    }
}

function Clear () {
    display.value = "0"
}

function Del () {
    display.value = display.value.slice(0, -1);
    if ( display.value == 0 ) {
        display.value = 0 
    }
}
