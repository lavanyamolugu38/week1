let employees = [
  { id: 1, name: "Anita", department: "Engineering", role: "Developer" },
  { id: 2, name: "Tarun", department: "HR", role: "Manager" },
  { id: 3, name: "Swety", department: "Engineering", role: "Tester" },
  { id: 4, name: "Kiran", department: "Sales", role: "Executive" },
  { id: 5, name: "Manoj", department: "Engineering", role: "Designer" }
];

// Function 1: Return employees by department
function getEmployeesByDepartment(department) {
  return employees.filter(emp => emp.department === department);
}

// Function 2: Search employees by name (partial match)
function searchEmployeesByName(namePart) {
  return employees.filter(emp =>
    emp.name.toLowerCase().includes(namePart.toLowerCase())
  );
}

// Function 3: Sort employees by name
function sortEmployeesByName() {
  return employees.slice().sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

// Test outputs
console.log(getEmployeesByDepartment("Engineering"));
console.log(searchEmployeesByName("an"));
console.log(sortEmployeesByName());