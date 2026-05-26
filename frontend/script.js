// Backend base URL. The Spring Boot backend should be running on this address.
const API_URL = "http://localhost:8080/students";

// Login elements
const loginPage = document.getElementById("loginPage");
const appPage = document.getElementById("appPage");
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

// Navigation elements
const homeButton = document.getElementById("homeButton");
const logoutButton = document.getElementById("logoutButton");
const featureSearch = document.getElementById("featureSearch");
const menuItems = document.querySelectorAll(".menu-item");
const dashboardCards = document.querySelectorAll(".dashboard-card");
const sections = document.querySelectorAll(".page-section");

// Form elements
const addStudentForm = document.getElementById("addStudentForm");
const searchStudentForm = document.getElementById("searchStudentForm");
const updateStudentForm = document.getElementById("updateStudentForm");
const deleteStudentForm = document.getElementById("deleteStudentForm");
const refreshStudentsButton = document.getElementById("refreshStudentsButton");

// Message elements
const addMessage = document.getElementById("addMessage");
const viewMessage = document.getElementById("viewMessage");
const searchMessage = document.getElementById("searchMessage");
const updateMessage = document.getElementById("updateMessage");
const deleteMessage = document.getElementById("deleteMessage");
const studentsTableBody = document.getElementById("studentsTableBody");
const searchResult = document.getElementById("searchResult");

// These keywords let the header search bar open a feature section.
const featureMap = [
    { keywords: ["home", "dashboard"], section: "dashboardSection" },
    { keywords: ["add", "create", "new"], section: "addSection" },
    { keywords: ["view", "all", "list", "table"], section: "viewSection" },
    { keywords: ["search", "find"], section: "searchSection" },
    { keywords: ["update", "edit"], section: "updateSection" },
    { keywords: ["delete", "remove"], section: "deleteSection" }
];

// Login is handled only in JavaScript for this beginner project.
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (username === "Admin" && password === "Admin@123") {
        loginMessage.textContent = "";
        loginPage.classList.add("hidden");
        appPage.classList.remove("hidden");
        showSection("dashboardSection");
    } else {
        showMessage(loginMessage, "Incorrect username or password. Please try again.", false);
    }
});

// Home button returns to the dashboard.
homeButton.addEventListener("click", function () {
    showSection("dashboardSection");
});

// Logout returns to the login page.
logoutButton.addEventListener("click", function () {
    appPage.classList.add("hidden");
    loginPage.classList.remove("hidden");
    loginForm.reset();
    featureSearch.value = "";
});

// Sidebar navigation.
menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
        showSection(item.dataset.section);
    });
});

// Dashboard cards navigation.
dashboardCards.forEach(function (card) {
    card.addEventListener("click", function () {
        showSection(card.dataset.section);
    });
});

// Header search bar opens a matching feature.
featureSearch.addEventListener("input", function () {
    const searchText = featureSearch.value.toLowerCase().trim();

    if (searchText.length === 0) {
        return;
    }

    const matchedFeature = featureMap.find(function (feature) {
        return feature.keywords.some(function (keyword) {
            return keyword.includes(searchText) || searchText.includes(keyword);
        });
    });

    if (matchedFeature) {
        showSection(matchedFeature.section);
    }
});

// Add a student using POST /students.
addStudentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("addName").value.trim(),
        age: Number(document.getElementById("addAge").value),
        major: document.getElementById("addMajor").value.trim(),
        course: document.getElementById("addCourse").value.trim()
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });

        if (!response.ok) {
            throw new Error("Could not add student.");
        }

        addStudentForm.reset();
        showMessage(addMessage, "Student added successfully.", true);
        await loadStudents();
    } catch (error) {
        showMessage(addMessage, "Error: make sure the backend and MongoDB are running.", false);
    }
});

// View all students using GET /students.
refreshStudentsButton.addEventListener("click", loadStudents);

// Search one student using GET /students/{id}.
searchStudentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = document.getElementById("searchId").value.trim();
    searchResult.classList.add("hidden");

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (response.status === 404) {
            showMessage(searchMessage, "No student found with this ID.", false);
            return;
        }

        if (!response.ok) {
            throw new Error("Could not search student.");
        }

        const student = await response.json();
        searchResult.innerHTML = createStudentDetails(student);
        searchResult.classList.remove("hidden");
        showMessage(searchMessage, "Student found.", true);
    } catch (error) {
        showMessage(searchMessage, "Error: make sure the backend and MongoDB are running.", false);
    }
});

// Update a student using PUT /students/{id}.
updateStudentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = document.getElementById("updateId").value.trim();
    const student = {
        name: document.getElementById("updateName").value.trim(),
        age: Number(document.getElementById("updateAge").value),
        major: document.getElementById("updateMajor").value.trim(),
        course: document.getElementById("updateCourse").value.trim()
    };

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(student)
        });

        if (response.status === 404) {
            showMessage(updateMessage, "No student found with this ID.", false);
            return;
        }

        if (!response.ok) {
            throw new Error("Could not update student.");
        }

        updateStudentForm.reset();
        showMessage(updateMessage, "Student updated successfully.", true);
        await loadStudents();
    } catch (error) {
        showMessage(updateMessage, "Error: make sure the backend and MongoDB are running.", false);
    }
});

// Delete a student using DELETE /students/{id}.
deleteStudentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = document.getElementById("deleteId").value.trim();
    const confirmDelete = confirm("Are you sure you want to delete this student?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (response.status === 404) {
            showMessage(deleteMessage, "No student found with this ID.", false);
            return;
        }

        if (!response.ok) {
            throw new Error("Could not delete student.");
        }

        deleteStudentForm.reset();
        showMessage(deleteMessage, "Student deleted successfully.", true);
        await loadStudents();
    } catch (error) {
        showMessage(deleteMessage, "Error: make sure the backend and MongoDB are running.", false);
    }
});

// Show one section and hide the others.
function showSection(sectionId) {
    sections.forEach(function (section) {
        section.classList.remove("active-section");
    });

    document.getElementById(sectionId).classList.add("active-section");

    menuItems.forEach(function (item) {
        item.classList.toggle("active", item.dataset.section === sectionId);
    });

    if (sectionId === "viewSection") {
        loadStudents();
    }
}

// Load students and display them in the table.
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Could not load students.");
        }

        const students = await response.json();
        displayStudents(students);
        showMessage(viewMessage, "Student table refreshed.", true);
    } catch (error) {
        studentsTableBody.innerHTML = `<tr><td colspan="5">Could not load students.</td></tr>`;
        showMessage(viewMessage, "Error: make sure the backend and MongoDB are running.", false);
    }
}

// Put all students inside the table body.
function displayStudents(students) {
    if (students.length === 0) {
        studentsTableBody.innerHTML = `<tr><td colspan="5">No students found.</td></tr>`;
        return;
    }

    studentsTableBody.innerHTML = students.map(function (student) {
        return `
            <tr>
                <td>${escapeHtml(student.id)}</td>
                <td>${escapeHtml(student.name)}</td>
                <td>${student.age}</td>
                <td>${escapeHtml(student.major)}</td>
                <td>${escapeHtml(student.course)}</td>
            </tr>
        `;
    }).join("");
}

// Create a small result card for one student.
function createStudentDetails(student) {
    return `
        <p><strong>ID:</strong> ${escapeHtml(student.id)}</p>
        <p><strong>Name:</strong> ${escapeHtml(student.name)}</p>
        <p><strong>Age:</strong> ${student.age}</p>
        <p><strong>Major:</strong> ${escapeHtml(student.major)}</p>
        <p><strong>Course:</strong> ${escapeHtml(student.course)}</p>
    `;
}

// Show a green success message or a red error message.
function showMessage(element, text, isSuccess) {
    element.textContent = text;
    element.classList.remove("success-message", "error-message");
    element.classList.add(isSuccess ? "success-message" : "error-message");
}

// Simple protection so displayed text cannot be treated as HTML.
function escapeHtml(value) {
    if (value === null || value === undefined) {
        return "";
    }

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
