// ===========================
// Employee Data
// ===========================

const employees = [
    {
        id: 1,
        name: "Nagendra",
        role: "Manager",
        department: "Human Resources"
    },
    {
        id: 2,
        name: "Eswari",
        role: "Developer",
        department: "Information Technology"
    },
    {
        id: 3,
        name: "Revathi",
        role: "Accountant",
        department: "Finance"
    },
    {
        id: 4,
        name: "Ravi",
        role: "Tester",
        department: "Information Technology"
    },
    {
        id: 5,
        name: "Priya",
        role: "HR Executive",
        department: "Human Resources"
    },
    {
        id: 6,
        name: "Suresh",
        role: "Software Engineer",
        department: "Information Technology"
    },
    {
        id: 7,
        name: "Anjali",
        role: "Financial Analyst",
        department: "Finance"
    },
    {
        id: 8,
        name: "Kiran",
        role: "Recruiter",
        department: "Human Resources"
    }
];

// ===========================
// HTML Elements
// ===========================

const employeeContainer = document.getElementById("employeeContainer");
const searchInput = document.getElementById("search");
const departmentSelect = document.getElementById("department");
const employeeCount = document.getElementById("employeeCount");
const noResults = document.getElementById("noResults");
const sortButton = document.getElementById("sortButton");

// ===========================
// Global Variable
// ===========================

let filteredEmployees = [...employees];

// ===========================
// Render Employee Cards
// ===========================

function renderCards(employeeList) {

    employeeContainer.innerHTML = "";

    if (employeeList.length === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }

    employeeList.forEach(employee => {

        const card = document.createElement("div");

        card.className = "employee-card";

        card.innerHTML = `

            <h3>${employee.name}</h3>

            <p>
                <strong>Role:</strong>
                ${employee.role}
            </p>

            <p>
                <strong>Department:</strong>
                ${employee.department}
            </p>

            <button>View Details</button>

        `;

        employeeContainer.appendChild(card);

    });

}

// ===========================
// Update Employee Count
// ===========================

function updateEmployeeCount(employeeList) {

    employeeCount.textContent =
        `Showing ${employeeList.length} Employee(s)`;

}

// ===========================
// Apply Search + Department Filter
// ===========================

function applyFilters() {

    const searchText =
        searchInput.value.toLowerCase();

    const selectedDepartment =
        departmentSelect.value;

    filteredEmployees = employees.filter(employee => {

        const matchesSearch =
            employee.name
            .toLowerCase()
            .includes(searchText);

        const matchesDepartment =
            selectedDepartment === "All" ||
            employee.department === selectedDepartment;

        return matchesSearch && matchesDepartment;

    });

    renderCards(filteredEmployees);

    updateEmployeeCount(filteredEmployees);

}// ===========================
// Sort Employees by Name
// ===========================

function sortEmployees() {

    filteredEmployees.sort((a, b) => {

        return a.name.localeCompare(b.name);

    });

    renderCards(filteredEmployees);

    updateEmployeeCount(filteredEmployees);

}

// ===========================
// Reset Filters (Optional)
// ===========================

function resetFilters() {

    searchInput.value = "";

    departmentSelect.value = "All";

    applyFilters();

}

// ===========================
// Event Listeners
// ===========================

// Live Search

searchInput.addEventListener("input", applyFilters);

// Department Filter

departmentSelect.addEventListener("change", applyFilters);

// Sort Button

sortButton.addEventListener("click", sortEmployees);

// ===========================
// Initial Page Load
// ===========================

applyFilters();