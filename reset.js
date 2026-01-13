import supabase from "./config.js";

// Elements
const Npass = document.getElementById("newPassword");
const Cpass = document.getElementById("confirmPassword");
const form = document.getElementById("resetForm");

async function Upass(e) {
  e.preventDefault();

  //  Check if fields are empty
  if (!Npass.value || !Cpass.value) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please fill in all fields!",
    });
    return;
  }

  // Check if passwords match
  if (Npass.value !== Cpass.value) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Passwords do not match!",
    });
    return;
  }


  try {
    // 4️⃣ Call Supabase to update password
    const { data, error } = await supabase.auth.updateUser({
      password: Npass.value,
    });

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
      
      return;
    }

    // 5️⃣ Success
    Swal.fire({
      icon: "success",
      title: "Password Reset!",
      text: "Your password has been updated successfully.",
    }).then(() => {
      // Redirect to login page
      window.location.href = "login.html";
    });

  } catch (err) {
    console.error(err);
    Swal.fire({
      icon: "error",
      title: "Something went wrong",
      text: "Please try again later.",
    });
   
  }
}

//  Attach event listener
form.addEventListener("submit", Upass);
