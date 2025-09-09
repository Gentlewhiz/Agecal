// Input variables
const day = document.getElementById('day');
const month = document.getElementById('month');
const year = document.getElementById('year');
const submit = document.getElementById('submit');

// Output variables
const yearOutput = document.getElementById('years-result');
const monthOutput = document.getElementById('months-result');
const dayOutput = document.getElementById('days-result');

// Query selectors for error messages
const dayError = document.getElementById('error-day');
const monthError = document.getElementById('error-month');
const yearError = document.getElementById('error-year');

// Declare global validation flag
let isValid = true;

// Event listener for the submit button
submit.addEventListener('click', CalculateDate);

// Day input validation
day.addEventListener("input", () => {
    if (+day.value > 31 || +day.value < 1) {
        dayError.textContent = 'Must be a valid day';
        isValid = false;
    } else {
        dayError.textContent = '';
        isValid = true;
    }
});

// Month input validation
month.addEventListener("input", () => {
    if (+month.value > 12 || +month.value < 1) {
        monthError.textContent = 'Must be a valid month';
        isValid = false;
    } else {
        monthError.textContent = '';
        isValid = true;
    }
});

// Year input validation
year.addEventListener("input", () => {
    const currentYear = new Date().getFullYear();
    if (+year.value > currentYear || +year.value < 1900) {
        yearError.textContent = 'Must be a valid year';
        isValid = false;
    } else {
        yearError.textContent = '';
        isValid = true;
    }
});

// Function to calculate age
function CalculateDate() {
    if (isValid) {
        const birthday = `${year.value}-${month.value}-${day.value}`;
        const birthdayObj = new Date(birthday);
        const ageDifMs = Date.now() - birthdayObj.getTime();
        
        if (ageDifMs < 0) {
            alert("Please enter a valid birth date.");
            return;
        }

        const ageDate = new Date(ageDifMs);
        const ageYears = ageDate.getUTCFullYear() - 1970;
        const ageMonths = ageDate.getUTCMonth();
        const ageDays = ageDate.getUTCDate() - 1;

        yearOutput.textContent = ageYears;
        monthOutput.textContent = ageMonths;
        dayOutput.textContent = ageDays;
    } else {
        alert('Please fill out all the fields correctly.');
    }
}
