console.log("Dashboard JS connected!");
const DASHBOARD_URL = "https://wrzpgsnkyjrlfaknaccb.supabase.co";
const DASHBOARD_KEY = "sb_publishable_uwFo7biaoNTWhRivRvlgOg_jynjpRzY";

const dashboardClient = window.supabase.createClient(
    DASHBOARD_URL,
    DASHBOARD_KEY
);
async function checkAdminLogin() {
    const { data } = await dashboardClient.auth.getSession();

    if (!data.session) {
        window.location.href = "login.html";
        return false;
    }

    return true;
}

async function loadStudents() {
    const isAdmin = await checkAdminLogin();

if (!isAdmin) return;
    console.log("Loading function started!");
    const studentList = document.getElementById("studentList");

    studentList.innerHTML =
        "<tr><td colspan='7'>Loading...</td></tr>";

    const { data, error } = await dashboardClient
        .from("students")
        .select("*");

    if (error) {
        console.error(error);
        studentList.innerHTML =
            `<tr><td colspan="7">${error.message}</td></tr>`;
        return;
    }

    studentList.innerHTML = "";

    if (!data || data.length === 0) {
        studentList.innerHTML =
            "<tr><td colspan='7'>No students found</td></tr>";
        return;
    }

    data.forEach((student) => {
        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.email,
            student.phone,
            student.department,
            student.college
        ].forEach((value) => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });
}

async function deleteStudent(studentId) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    const { error } = await dashboardClient
        .from("students")
        .delete()
        .eq("id", studentId);

    if (error) {
        console.error(error);
        alert("Delete failed: " + error.message);
        return;
    }

    alert("Student deleted successfully!");
    loadStudents();
}
loadStudents();

