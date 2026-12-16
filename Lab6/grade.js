// ============================================================================
// PART 1: IDENTIFIED ERRORS IN ORIGINAL CODE (10 Errors Found)
// ============================================================================
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" is missing 'return', causing the form to submit and refresh the page immediately.
// Error 2 (grade.html, Line 17): onclick="showtable()" uses wrong casing; JS is case-sensitive and the function is named showTable().
// Error 3 (grade.html, Line 19): <script src="grades.js"> points to a non-existent file; the actual file is named grade.js.
// Error 4 (grade.js, Line 5): if (name = "") uses a single '=' (assignment) instead of '===' (comparison), overwriting name with "".
// Error 5 (grade.js, Line 9): isNan(mark) is misspelled; the built-in JavaScript function is isNaN(mark).
// Error 6 (grade.js, Line 14): if (mark < 0 && mark > 100) uses '&&' (AND) which is impossible; it must use '||' (OR).
// Error 7 (grade.js, Line 28): document.getElementByID("result") has a capital 'D'; it must be getElementById().
// Error 8 (grade.js, Line 30): .style.colour uses British spelling; CSS/JS DOM property requires American spelling (.style.color).
// Error 9 (grade.js, Line 38): Loop starts at 'let i = 1', skipping index 0 ("A" / "80-100"); it must start at 'let i = 0'.
// Error 10 (grade.js, Line 42): .innerHtml has incorrect casing; the DOM property must be .innerHTML.
// ============================================================================

// Validates inputs, calculates the letter grade, and displays the styled result
function checkMark() {
  let name = document.forms["gradeForm"]["name"].value.trim();
  let markInput = document.forms["gradeForm"]["mark"].value.trim();

  // Check for empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extended: Check for empty mark field
  if (markInput === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Check if mark is non-numeric
  if (isNaN(markInput)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  // Convert input to number and validate range (0 to 100)
  let mark = Number(markInput);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine grade and corresponding display color
  let grade;
  let resultColor;

  if (mark >= 80) {
    grade = "A";
    resultColor = "green";
  } else if (mark >= 65) {
    grade = "B";
    resultColor = "green";
  } else if (mark >= 50) {
    grade = "C";
    resultColor = "orange";
  } else {
    grade = "F";
    resultColor = "red";
  }

  // Display result message in the appropriate color
  let resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;
  resultEl.style.color = resultColor;

  // Extended: Display the timestamp when the grade was checked
  let timeEl = document.getElementById("checkedTime");
  timeEl.innerHTML = "Checked on: " + new Date();
  timeEl.style.color = resultColor;

  // Return false to prevent form submission from reloading the page
  return false;
}

// Extended: Generates a random whole number between 0 and 100 into the mark field
function generateRandomMark() {
  let randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Displays the complete grade reference table
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];

  // Include table headers for clarity
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";

  // Loop starts at 0 so all four grades (A, B, C, F) are displayed
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }

  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}