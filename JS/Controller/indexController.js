import { obtenerSolicitudes, registrarSolicitud, actualizarSolicitud, eliminarSolicitud, obtenerSolicitudId } from "../Service/mantenimientoService.js";

//Referencias a los elementos
const frmSolicitud = document.getElementById("frmSolicitudes");//Referencia al formulario completo
const idSolicitud = document.getElementById("idSolicitud"); //Campo escondido para el id
const txtArea = document.getElementById("txtArea");//Campo de Area
const txtDescripcion = document.getElementById("txtDescripcion"); //Campo de descripción
const txtFecha = document.getElementById("txtFecha"); //Campo de fecha
const txtPrioridad = document.getElementById("txtPrioridad"); //Campo de prioridad
const btnAgregarSolicitud = document.getElementById("btnAgregarSolicitud"); //Boton de guardar
const btnCancelarSolicitud = document.getElementById("btnCancelarSolicitud"); //Boton para cancelar solicitud
const tbSolicitudes = document.getElementById("tbSolicitudes"); //tbody

//Funcion para cargar a los productos en las tablas
async function cargarSolicitudes() {
    try {
        const solicitud = await obtenerSolicitudes(); //Traemos el JSON
        tbSolicitudes.innerHTML = "";
        //por cada objeto en el JSON se creara una fila
        solicitud.forEach((solicitudes) => {
            tbSolicitudes.innerHTML += `
                <tr>
                <td>${solicitudes.id}</td>
                <td>${solicitudes.Area}</td>
                <td>${solicitudes.Descripcion}</td>
                <td>${solicitudes.FechaSolicitud}</td>
                <td>${solicitudes.Prioridad}</td>
                <td>
                    <button class="btn btn-danger" onclick ="removerSolicitud(${solicitudes.id})">Eliminar</button>
                    <button class="btn btn-dark" onclick ="cargarSolicitudId(${solicitudes.id})">Editar</button></td>
                </tr>
            `;
        });
    }
    catch (error) {
        alert(error);
        console.error(error);
    }
}

document.addEventListener("DOMContentLoaded", async function () {
    await cargarSolicitudes();
})

frmSolicitud.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id =idSolicitud.value.trim();
    const area = txtArea.value.trim();
    const descripcion = txtDescripcion.value.trim();
    const fechaSolicitud = txtFecha.value.trim();
    const prioridad = txtPrioridad.value.trim();

    if (area == "" || descripcion == "" || fechaSolicitud == "" || prioridad == "") {
        alert("Todos los campos son obligatorios")
        return;
    }

    const solicitud = {
        Area: area,
        Descripcion: descripcion,
        FechaSolicitud: fechaSolicitud,
        Prioridad: prioridad
    }

    try{
        if (id != ""){
            await actualizarSolicitud(id, solicitud);
            alert("Se ha actualizado la solicitud con éxito")
        }
        else {
            await registrarSolicitud(solicitud)
            alert("Solicitud guardada con éxito")
        }
        resetearFormulario();
        await cargarSolicitudes();
    }
    catch(error){
        alert("No se pudo agregar a la solicitud" + error)
    }
});

function resetearFormulario(){
    frmSolicitud.reset();
    idSolicitud.value = "";
    btnAgregarSolicitud.textContent = "Guardar";
    btnCancelarSolicitud.classList.add("d-none")
}

btnCancelarSolicitud.addEventListener("click", resetearFormulario);

async function removerSolicitud(id){
    const confirmar = confirm("¿Deseas eliminar esta solicitud?");
    if (!confirmar){
        return;
    }
    try{
        await eliminarSolicitud(id);
        alert("Solicitud eliminada con éxito");
        resetearFormulario();
        await cargarSolicitudes();
    }
    catch (error){
        alert("No se pudo eliminar la solicitud" + error)
    }
}

//Funcion para colocar los valores en los campos del formulario
async function cargarSolicitudId(id) {
    try{
        const solicitud = await obtenerSolicitudId(id);

        idSolicitud.value = solicitud.id
        txtArea.value = solicitud.Area;
        txtDescripcion.value = solicitud.Descripcion;
        txtFecha.value = solicitud.FechaSolicitud;
        txtPrioridad.value = solicitud.Prioridad;

        btnAgregarSolicitud.textContent = "Actualizar";
        btnCancelarSolicitud.classList.remove("d-none"); //El boton de cancelar se mostrar

        //Redirección al formulario
        frmSolicitud.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    catch(error){
        alert("No se pudieron cargar los datos de la solicitud, intente de nuevo más tarde." + error);
        console.error(error);
    }
}
window.removerSolicitud = removerSolicitud;
window.cargarSolicitudId = cargarSolicitudId;