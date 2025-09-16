const form = document.getElementById("personaForm");
const lista = document.getElementById("listaPersonas");

let personas = JSON.parse(localStorage.getItem("personas")) || [];
let editIndex = null;

function render() {
  lista.innerHTML = "";

  if (personas.length === 0) {
    document.getElementById("mensaje-vacio").style.display = "block";
  } else {
    document.getElementById("mensaje-vacio").style.display = "none";

    personas.forEach((p, index) => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${p.nombre}</td>
        <td>${p.correo}</td>
        <td>${p.telefono}</td>
        <td>
          <button class="btn btn-warning btn-sm me-1" onclick="editar(${index})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="eliminar(${index})">Eliminar</button>
        </td>
      `;
      lista.appendChild(row);
    });
  }

  localStorage.setItem("personas", JSON.stringify(personas));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;

  if (editIndex !== null) {
    // Editando
    personas[editIndex] = { nombre, correo, telefono };
    editIndex = null;
  } else {
    // Nuevo
    personas.push({ nombre, correo, telefono });
  }

  render();
  form.reset();
});

function eliminar(i) {
  personas.splice(i, 1);
  render();
}

function editar(i) {
  const persona = personas[i];
  document.getElementById("nombre").value = persona.nombre;
  document.getElementById("correo").value = persona.correo;
  document.getElementById("telefono").value = persona.telefono;
  editIndex = i;
}

render();