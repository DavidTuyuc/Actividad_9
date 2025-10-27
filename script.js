function login() {
  let usuario = document.getElementById("usuario").value;
  let clave = document.getElementById("clave").value;
  if (usuario === "alumno" && clave === "2025") {
    alert("Bienvenido " + usuario);
    document.getElementById("contenido").style.display = "block";
  } else {
    alert("Usuario o contraseña incorrectos");
  }
}

function generarCampos() {
  let cantidad = parseInt(document.getElementById("cantidad").value);
  let camposDiv = document.getElementById("campos");
  camposDiv.innerHTML = "";
  for (let i = 1; i <= cantidad; i++) {
    camposDiv.innerHTML += `<label>Nota ${i}:</label><input type="number" id="nota${i}" min="0" max="100"><br>`;
  }
}

function calcularPromedio() {
  let cantidad = parseInt(document.getElementById("cantidad").value);
  let suma = 0;
  for (let i = 1; i <= cantidad; i++) {
    suma += parseFloat(document.getElementById(`nota${i}`).value) || 0;
  }
  let promedio = suma / cantidad;

  let bonus = document.getElementById("bonus").checked;
  if (bonus) promedio += 5;

  let tipo = document.querySelector('input[name="tipo"]:checked').value;
  if (tipo === "ponderado") promedio *= 1.1;

  document.getElementById("resultado").innerText = "Promedio final: " + promedio.toFixed(2);
}
