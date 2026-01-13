import supabase from "./config.js";

const email = document.getElementById("email");
const pass = document.getElementById("password");
const Lform = document.getElementById("Lform");

Lform.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!email.value || !pass.value) {
    Swal.fire({
      icon: "error",
      title: "Empty Fields",
      text: "Please enter both email and password",
    });
    return;
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: pass.value,
    });

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message,
      });
      return;
    }

    // Get name from localStorage (set during signup)
    const name = localStorage.getItem("currentUserName") || email.value;

    // Save current logged-in user info in localStorage
    localStorage.setItem("loggedInUserName", name);
    localStorage.setItem("loggedInUserEmail", email.value);

    Swal.fire({
      icon: "success",
      title: "Login Successful 🎉",
      text: "Welcome back! Redirecting...",
      timer: 1500,
      showConfirmButton: false,
    });

    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);

  } catch (err) {
    console.error(err);
    Swal.fire({
      icon: "error",
      title: "Something went wrong",
      text: "Please try again later",
    });
  }
});
