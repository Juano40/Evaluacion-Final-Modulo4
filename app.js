const API_URL = "https://jsonplaceholder.typicode.com/users";
const output = document.getElementById("output");
let users = [];

// Cargar datos al iniciar la pagina
const loadData = async () => {
    try {
        const response = await fetch(API_URL);
        users = await response.json();
        console.log("Datos cargados correctamente");
    } catch (error) {
        console.error("Error al cargar datos:", error);
        output.innerHTML = "<h2>Error</h2><p>No se pudo cargar la información.</p>";
    }
};

// Llamar a la función de carga
loadData();

// --- Funciones ---

const listAllUserNames = () => {
    //usar map para obtener los nombres de los usuarios
    const names = users.map(u => `<li>${u.name}</li>`).join("");
    //usar innerHTML
    output.innerHTML = `<h2>Nombres de Usuarios</h2><ol>${names}</ol>`;
};

const showBasicInfoByPrompt = () => {
    //usar prompt para pedir el nombre del usuario
    const nombre = prompt("Ingrese el nombre del usuario:");
    //usar find para buscar el usuario por nombre
    const u = users.find(user => user.name.toLowerCase() === nombre?.toLowerCase());
    
    if (u) {
        //mostrar la informacion basica del usuario (nombre, email, username) usando innerHTML
        output.innerHTML = `
            <h2>Información Básica</h2>
            <p>Nombre: ${u.name}</p>
            <p>Email: ${u.email}</p>
            <p>Username: ${u.username}</p>`;
    } else {
        output.innerHTML = "<h2>Error</h2><p>Usuario no encontrado.</p>";
    }
};

const showAddressByPrompt = () => {
    const nombre = prompt("Ingrese el nombre del usuario:");
    const u = users.find(user => user.name.toLowerCase() === nombre?.toLowerCase());
    
    if (u) {
        //mostrar la direccion del usuario (calle, suite, ciudad, zipcode) usando innerHTML
        output.innerHTML = `
            <h2>Dirección de ${u.name}</h2>
            <p>Calle: ${u.address.street}</p>
            <p>Suite: ${u.address.suite}</p>
            <p>Ciudad: ${u.address.city}</p>
            <p>Zipcode: ${u.address.zipcode}</p>`;
    }
};

const showAdvancedInfoByPrompt = () => {
    const nombre = prompt("Ingrese el nombre del usuario:");
    const u = users.find(user => user.name.toLowerCase() === nombre?.toLowerCase());
    
    if (u) {
        //mostrar la informacion avanzada usando innerHTML
        output.innerHTML = `
            <h2>Información Avanzada: ${u.name}</h2>
            <p>Username: ${u.username}</p>
            <p>Email: ${u.email}</p>
            <p>Teléfono: ${u.phone}</p>
            <p>Website: ${u.website}</p>
            <p>Compañía: ${u.company.name}</p>
            <p>Dirección: ${u.address.street}, ${u.address.city}</p>`;
    }
};

const listCompaniesWithCatchphrase = () => {
    //usar map para obtener las empresas y sus slogans
    const companies = users.map(u => `<li><strong>${u.company.name}</strong>: "${u.company.catchPhrase}"</li>`).join("");
    //usar innerHTML para mostrar la lista
    output.innerHTML = `<h2>Empresas y Slogans</h2><ul>${companies}</ul>`;
};

const listUserNamesAlphabetically = () => {
    //usar map para obtener los nombres
    const names = users.map(u => u.name);
    //usar sort para ordenar y join para convertir a cadena separada por comas
    const sortedNames = names.sort().join("</li><li>");
    //usar innerHTML
    output.innerHTML = `<h2>Nombres Ordenados</h2><ol><li>${sortedNames}</li></ol>`;
};
