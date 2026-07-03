let employees = [
  { name: "Lavanya", salary: 50000 },
  { name: "Mini", salary: 40000 },
  { name: "Swety", salary: 60000 }
];

let totalSalary = 0;

for (let emp of employees) {
  totalSalary = totalSalary + emp.salary;
}

console.log(totalSalary);