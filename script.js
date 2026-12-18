
const SUPABASE_URL = "https://wrzpgsnkyjrlfaknaccb.supabase.co";
const SUPABASE_KEY = "sb_publishable_uwFo7biaoNTWhRivRvlgOg_jynjpRzY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

// Load students from Supabase
async function loadStudents() {

    studentList.innerHTML = "<tr><td colspan='6'>Loading students...</td></tr>";

    const { data, error } = await supabaseClient
        .from("students")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        studentList.innerHTML = "<tr><td colspan='6'>Error loading students</td></tr>";
        console.error(error);
        return;
    }

    studentList.innerHTML = "";

    if (data.length === 0) {
        studentList.innerHTML = "<tr><td colspan='6'>No students registered</td></tr>";
        return;
    }

    data.forEach(student => {

        const row = document.createElement("tr");

        [student.name, student.email, student.phone,
         student.department, student.college].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value || "";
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

// Register student
studentForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value.trim();
    const college = document.getElementById("college").value.trim();

    message.textContent = "Registering...";

    const { error } = await supabaseClient
        .from("students")
        .insert([{
            name,
            email,
            phone,
            department,
            college
        }]);

    if (error) {
        message.textContent = "Registration failed: " + error.message;
        console.error(error);
        return;
    }

    message.textContent = "Registration Successful!";

    studentForm.reset();

    loadStudents();
});

// Delete student - Admin only
async function deleteStudent(id) {

    const { data: { session } } = await supabaseClient.auth.getSession();

    if (!session) {
        alert("Please login as Admin to delete students.");
        window.location.href = "login.html";
        return;
    }

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    const { error } = await supabaseClient
        .from("students")
        .delete()
        .eq("id", id);

    if (error) {
        alert("Delete failed: " + error.message);
        console.error(error);
        return;
    }

    alert("Student deleted successfully!");

    loadStudents();
}

// Load dashboard when page opens
loadStudents();
