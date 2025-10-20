var user = document.getElementById("user");
var pass = document.getElementById("pass");

function logar() {
  if (user.value === "admin" && pass.value === "123") {
    window.location.href = "inicio.html";
  } else {
    alert("userario ou senha incorretos.");
  }
}
