function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;

}
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
function percentage(a, b) {
    return (a / b) * 100;
}

function calculate() {
    if (value1 !== null && value2 !== null && operator !== null) {
        let result;

        switch (operator) {
            case "+":
                result = add(Number(value1), Number(value2));
                break;
            case "-":
                result = subtract(Number(value1), Number(value2));
                break;
            case "*":
                result = multiply(Number(value1), Number(value2));
                break;
            case "/":
                result = divide(Number(value1), Number(value2));
                break;
            case "%":
                result = percentage(Number(value1), Number(value2));
                break;

        }

        display.textContent = result;

        // prepare for next operation
        value1 = result.toString();
        value2 = null;

        return result;
    }
}
let value1 = null;
let value2 = null;
let operator = null;
let justCalculated = false;

const btnNum = document.querySelectorAll(".num");
const btnAdd = document.querySelector("#add");
const btnSubtract = document.querySelector("#substract");
const btnMultiply = document.querySelector("#multiply");
const btnDivide = document.querySelector("#divided");
const btnPercentage = document.querySelector("#percentage");
const btnEqual = document.querySelector("#equal");
const btnClear = document.querySelector("#clear");
const btnDelete = document.querySelector("#delete");
const btnDecimal = document.querySelector("#decimal");
const display = document.querySelector("#result");


btnNum.forEach(button => {
    button.addEventListener("click", (e) => {
        const value = e.target.textContent;
        if (justCalculated) {
            value1 = null;
            value2 = null;
            operator = null;
            justCalculated = false;
        }
        if (operator === null) {
            //treat value1 as string  6,7=67
            value1 = (value1 ?? "") + value;
            display.textContent = value1;
            document.getElementById("calculate").textContent = value1;
        } else {

            value2 = (value2 ?? "") + value;
            display.textContent = value2;
            document.getElementById("calculate").textContent = value1 + " " + operator + " " + value2;
        }

    });
});

btnClear.addEventListener("click", () => {
    value1 = null;
    value2 = null;
    operator = null;
    display.textContent = "0";
    document.getElementById("calculate").textContent = "";
});

btnDelete.addEventListener("click", () => {

    if (operator === null) {
        ;
        value1 = value1 ? value1.slice(0, -1) : null;
        display.textContent = value1 || "0";
        document.getElementById("calculate").textContent = value1;
    } else {
        value2 = value2 ? value2.slice(0, -1) : null;
        display.textContent = value2 || "0";
        document.getElementById("calculate").textContent = value1 + " " + operator + " " + value2;
    }
});
btnAdd.addEventListener("click", () => {
    if (value1 !== null) {
        calculate();
        justCalculated = false;  // 🔥 calculate first
        operator = "+";
        document.getElementById("calculate").textContent = value1 + " " + operator;
        // then set new operator
    }
});
btnSubtract.addEventListener("click", () => {
    if (value1 !== null) {
        calculate();
        justCalculated = false;
        operator = "-";
        document.getElementById("calculate").textContent = value1 + " " + operator;

    }
});

btnMultiply.addEventListener("click", () => {
    if (value1 !== null) {
        calculate();
        justCalculated = false;
        operator = "*";
        document.getElementById("calculate").textContent = value1 + " " + operator;
    }
});

btnDivide.addEventListener("click", () => {
    if (value1 !== null) {
        calculate();
        justCalculated = false;
        operator = "/";
    }
});

btnPercentage.addEventListener("click", () => {
    if (value1 !== null) {
        calculate();
        justCalculated = false;
        operator = "%";
        document.getElementById("calculate").textContent = value1 + " " + operator;

    }
});

btnDecimal.addEventListener("click", () => {
    if (operator === null) {
        if (!value1?.includes(".")) {
            value1 = (value1 ?? "0") + ".";
            display.textContent = value1;
        }
    } else {
        if (!value2?.includes(".")) {
            value2 = (value2 ?? "0") + ".";
            display.textContent = value2;
        }
    }
});
btnEqual.addEventListener("click", () => {
    calculate();
    operator = null;
    justCalculated = true;
    document.getElementById("calculate").textContent = "";
});
