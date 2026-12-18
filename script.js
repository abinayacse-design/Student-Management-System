const SUPABASE_URL ="https://wrzpgsnkyjrlfaknaccb.supabase.co";
const SUPABASE_KEY = "sb_publishable_uwFo7biaoNTWhRivRvlgOg_jynjpRzY";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const department = document.getElementById("department").value.trim();
    const college = document.getElementById("college").value.trim();

    if (!name || !email || !phone || !department || !college) {
        alert("Please fill all the fields!");
        return;
    }

    const { data, error } = await supabaseClient
        .from("students")
        .insert([{
            name,
            email,
            phone,
            department,
            college
        }]);

    if (error) {
        console.error(error);
        alert("Registration failed: " + error.message);
        return;
    }

    alert("Student registered successfully!");
    studentForm.reset();
});
