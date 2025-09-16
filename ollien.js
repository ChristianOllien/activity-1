const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

const grades = [70, 80, 90];

console.log("All Students:", [...sectionA, ...sectionB, "Faith"]);

const { brand, model, year, owner: { name, age } } = car;
console.log(`Car: ${brand} ${model} (${year})`);
console.log(`Owner: ${name}, Age: ${age}`);
console.log("Updated Grades:", grades.map(grade => grade + 5));
