let employees = [
  { name: "Tarun", department: "HR" },
  { name: "Anu", department: "Engineering" },
  { name: "Kiran", department: "Engineering" }
];

let engineeringEmployees = employees.filter(emp => emp.department === "Engineering");

console.log(engineeringEmployees);