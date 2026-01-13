import supabase from "./config.js";

// Elements
const forgotForm = document.getElementById("forgotForm");
const email = document.getElementById("email");


forgotForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // prevent page reload

  // Check if email is entered
  if (!email.value) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter your email!",
    });
    return;
  }

  
  try {
    // Supabase forgot password call
    const { data, error } = await supabase.auth.resetPasswordForEmail(
      email.value,
      {
        redirectTo: "http://127.0.0.1:5500/reset.html" // absolute URL
      }
    );

    if (error) {
      // Show Supabase error
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
      btn.disabled = false; // re-enable button
      return;
    }

    // Success
    Swal.fire({
      icon: "success",
      title: "Email Sent!",
      text: "A password reset link has been sent to your email.",
    }).then(() => {
      // Optionally clear form
      forgotForm.reset();
     
    });

    console.log(data);

  } catch (err) {
    // Catch unexpected errors
    console.error(err);
    Swal.fire({
      icon: "error",
      title: "Something went wrong",
      text: "Please try again later.",
    });
  }
});


