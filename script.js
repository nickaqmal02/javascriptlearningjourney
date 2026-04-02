// Original array
const numbers = [1, 2, 3, 4, 8];
console.log("Original array:", numbers);

// Square function
function square(element) {
    return Math.pow(element, 2);
}

// Using .map() to create new array
const squares = numbers.map(square);
console.log("Squared array:", squares);

// Display in HTML 
document.getElementById("result").innerHTML = `
    <strong>Original:</strong> [${numbers}]<br>
    <strong>After .map(square):</strong> [${squares}]
`;

// Additional examples in console
console.log("\n--- More .map() Examples ---");
console.log("Double each number:", numbers.map(x => x * 2));
console.log("Add 10 to each:", numbers.map(x => x + 10));
console.log("Check if even:", numbers.map(x => x % 2 === 0));