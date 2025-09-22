// Asegúrate de tener un array para tus amigos y un elemento de input en tu HTML
let listaDeAmigos = []; // Este es tu array de amigos

function agregarAmigo() {
  // 1. Capturar el valor del campo de entrada
  const inputNombre = document.getElementById('amigo'); // Asume que tu input tiene el ID 'campoNombre'
  const nombre = inputNombre.value;

  // 2. Validar la entrada
  if (nombre.trim() === "") { // .trim() elimina espacios en blanco al inicio y final
    alert("Por favor, inserte un nombre.");
    return; // Detiene la ejecución de la función si el campo está vacío
  }

  // 3. Actualizar el array de amigos
  listaDeAmigos.push(nombre);
  console.log("Lista de amigos actualizada:", listaDeAmigos); // Muestra la lista actualizada en la consola del navegador

  // 4. Limpiar el campo de entrada
  inputNombre.value = "";
}

function mostrarAmigos(amigos) {
  // Obtener la lista HTML por su ID
  const listaAmigos = document.getElementById('amigo'); // Asegúrate de que tu lista tenga este ID

  // Limpiar la lista antes de agregar nuevos elementos
  listaAmigos.innerHTML = "";

  // Iterar sobre el arreglo de amigos
  for (let i = 0; i < amigos.length; i++) {
    const nombreAmigo = amigos[i];

    // Crear un nuevo elemento de lista <li>
    const listItem = document.createElement('li');

    // Asignar el nombre del amigo como texto del elemento
    listItem.textContent = nombreAmigo; // O `listItem.innerHTML = nombreAmigo;`

    // Agregar el elemento <li> a la lista HTML
    listaAmigos.appendChild(listItem);
  }
}

// Ejemplo de uso:
const misAmigos = ["Ana", "Juan", "María", "Carlos"];
mostrarAmigos(misAmigos);



function sortearAmigo() {
  // No inicializar 'amigos' aquí, sino usar 'listaDeAmigos'
  const resultadoElemento = document.getElementById("resultado");

  // 1. Validar que haya amigos disponibles
  if (listaDeAmigos.length === 0) { // <-- Usar listaDeAmigos aquí
    resultadoElemento.innerHTML = "No hay amigos disponibles para sortear.";
    return;
  }

  // Lógica para el sorteo aquí (por ejemplo, obtener un amigo aleatorio)
  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSortead = listaDeAmigos[indiceAleatorio];

  resultadoElemento.innerHTML = `El amigo sorteado es: ${amigoSortead}`;
}

// --- Consideraciones Adicionales ---
// 1. Asegúrate de tener un input con el ID 'amigo' en tu HTML.
// 2. Asegúrate de tener un elemento de lista con el ID 'lista-amigos-html' en tu HTML.
// 3. Asegúrate de tener un elemento con el ID 'resultado' en tu HTML para mostrar el sorteo.

// Ejemplo de llamada inicial (opcional, si quieres mostrar una lista inicial)
// const misAmigosIniciales = ["Ana", "Juan", "María", "Carlos"];
// listaDeAmigos = misAmigosIniciales; // Si quieres iniciar con amigos
// mostrarAmigos(listaDeAmigos);