document.getElementById("signupFormElement").addEventListener("submit", async (e) => {
    e.preventDefault();

    const Username = document.getElementById("Username").value;
    const Email = document.getElementById("Email").value;
    const Password = document.getElementById("Password").value;
    const Phone = document.getElementById("Phone").value;
    const role = document.getElementById("role").value;

    try {
        const res = await fetch("http://localhost:6500/SignUp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ Username, Email, Password, Phone, role })
        });

        const data = await res.json();

        if (res.ok) {
            alert("Signup Successful!");
            document.getElementById("signupFormElement").reset();
        } else {
            alert(data.message || "Signup failed");
        }

    } catch (err) {
        alert("Error: " + err.message);
    }
});



//Handle Login
console.log("SCRIPT LOADED!"); // Confirm script is loaded

// Get the login form

console.log("SCRIPT LOADED!");

// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginFormElement");

    // Handle login form submission
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault(); // Prevent page reload
            console.log("FORM SUBMITTED");

            const Email = document.getElementById("loginEmail").value;
            const Password = document.getElementById("loginPassword").value;

            console.log("Email:", Email, "Password:", Password);

            try {
                const res = await fetch("http://localhost:6500/login", {
                    method: "POST", // Matches backend
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ Email, Password })
                });

                const data = await res.json();
                console.log("Response from server:", data);

                if (res.ok) {
                    alert(`Welcome back, ${data.user?.Email || "user"}!`);
                } else {
                    alert(data.message || "Login failed");
                }

            } catch (err) {
                console.error("Error logging in:", err);
                alert("Login failed: " + err.message);
            }
        });
    } else {
        console.error("Login form not found! Check your form ID.");
    }
});



 

