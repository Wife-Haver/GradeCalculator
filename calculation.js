// Declare variables in a scope accessible to all functions
let seatworkScore, seatworkTotal, examScore, examTotal, resultLabel;
let seatworkWeight = 40;
let examWeight = 60;

function calc(int1, int2, weight) {
    // Convert string values to numbers and handle empty inputs
    int1 = parseFloat(int1) || 0;
    int2 = parseFloat(int2) || 1; // Avoid division by zero
    
    let result = (int1 / int2) * weight;
    return result;
}

function main() {
    seatworkScore = document.getElementById('seatwork-score');
    seatworkTotal = document.getElementById('seatwork-total');
    examScore = document.getElementById('exam-score');
    examTotal = document.getElementById('exam-total');
    resultLabel = document.getElementById('result-label');
    
    const button = document.getElementById('calculate-button');
    button.addEventListener('click', calcBtnPressed);
}

function calcBtnPressed() {
    // Calculate seatwork grade with current input values
    let seatworkGrade = calc(seatworkScore.value, seatworkTotal.value, seatworkWeight);
    
    // Calculate exam grade
    let examGrade = calc(examScore.value, examTotal.value, examWeight);
    
    // Calculate total grade
    let totalGrade = seatworkGrade + examGrade;
    
    // Display the results
    console.log("Seatwork Grade:", seatworkGrade.toFixed(2));
    console.log("Exam Grade:", examGrade.toFixed(2));
    console.log("Total Grade:", totalGrade.toFixed(2));
    
    // Update the result label
    resultLabel.innerHTML = `Seatwork: ${seatworkGrade.toFixed(2)}%<br>
                             Exam: ${examGrade.toFixed(2)}%<br>
                             Total: ${totalGrade.toFixed(2)}%`;
}

// Only run main when DOM is loaded
document.addEventListener('DOMContentLoaded', main);