forms.forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      if (form.querySelector("#login-email")) {
        const email = document.querySelector("#login-email").value;
        const password = document.querySelector("#login-password").value;

        const res = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (data.error) return showToast(data.error);

        localStorage.setItem("user", JSON.stringify(data.user));
        showToast("Login exitoso");

        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      }

      else if (form.querySelector("#register-email")) {
        const name = document.querySelector("#register-name").value;
        const lastname = document.querySelector("#register-lastname").value;
        const email = document.querySelector("#register-email").value;
        const password = document.querySelector("#register-password").value;
        const confirm = document.querySelector("#register-confirm").value;

        if (password.length < 8) {
          return showToast("Mínimo 8 caracteres");
        }

        if (password !== confirm) {
          return showToast("Las contraseñas no coinciden");
        }

        const res = await fetch("http://localhost:3000/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, lastname, email, password })
        });

        const data = await res.json();

        showToast(data.message || data.error);

        setTimeout(() => {
          window.location.href = "index.html";
        }, 1200);
      }

      else if (form.querySelector("#current-password")) {
        const current = document.querySelector("#current-password").value;
        const newPass = document.querySelector("#new-password").value;
        const repeat = document.querySelector("#repeat-password").value;

        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) return showToast("Debes iniciar sesión");

        if (newPass !== repeat) {
          return showToast("Las contraseñas no coinciden");
        }

        const res = await fetch("http://localhost:3000/auth/change-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            current_password: current,
            new_password: newPass
          })
        });

        const data = await res.json();

        showToast(data.message || data.error);
        form.reset();
      }

      else if (form.querySelector("#recovery-email")) {
        showToast("Función no implementada");
      }

    } catch (error) {
      showToast("Error");
      console.error(error);
    }
  });
});