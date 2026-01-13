import supabase from "./config.js";

const Sform = document.getElementById("Sform");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const password = document.getElementById("password");

Sform.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (password.value.length < 6) {
    Swal.fire({
      icon: "error",
      title: "Weak Password",
      text: "Password must be at least 6 characters long",
    });
    return;
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: email.value,
      password: password.value
    });

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: error.message,
      });
      return;
    }

    // Save name in localStorage
    localStorage.setItem("currentUserName", fullName.value);
    localStorage.setItem("currentUserEmail", email.value);

    Swal.fire({
      icon: "success",
      title: "Signup Successful",
      text: "Your account has been created!",
    }).then(() => {
      window.location.href = "login.html";
    });

  } catch (err) {
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Something went wrong. Try again!",
    });
    console.error(err);
  }
});
