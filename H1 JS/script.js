let name = prompt("Enter your name:");
let age = prompt("Enter your age:");

age = Number(age);

if (isNaN(age)) {
  console.error("Error: Please enter a valid number for age.");
} else {
  if (age < 18) {
    alert(`Hello ${name}, you are under 18. Keep`);
    console.log(`Hello ${name}, you are under 18.`);
  } else {
    alert(`Hello ${name}, you are 18 or older.`);
    console.log(`Hello ${name}, you are 18 or older.`);
  }
}
