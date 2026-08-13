//url de la Api o EndPoint

const API_URL = "https://retoolapi.dev/OTvV5J/SolicitudesMantenimientoAPI";

//Funcion para obtener datos
export async function obtenerSolicitudes() {
    try {
        const respuesta = await fetch(API_URL); //GET por defecto
        if (!respuesta.ok) {
            throw new Error("Error al obtener las solicitudes")
        }
        const solicitud = await respuesta.json();//Convertir la llamada de la API a JSON
        return solicitud;//Enviamos el JSON al controller
    }
    catch (error) {
        console.error("Error al obtener las solicitudes: " + error);
        throw error;//Propagar el error al try-catch siguiente
    }
}

export async function obtenerSolicitudId(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);
        if (!respuesta.ok) {
            throw new Error("Error al obtener la solicitud: " + respuesta.statusText);
        }
        const solicitud = await respuesta.json();
        return solicitud;
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}

//funcion para agregar una solicitud
export async function registrarSolicitud(solicitud) {
    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(solicitud)
        });

        if (!respuesta.ok) {
            throw new Error("Error al agregar la solicitud: " + respuesta.statusText);
        }

        const nuevaSolicitud = await respuesta.json();
        return nuevaSolicitud; //Retornamos la nueva solicitud al controller
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}

//funcion para eliminar una solicitud
export async function eliminarSolicitud(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}

//Funcion para actualizar solicitudes
export async function actualizarSolicitud(id, solicitud) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(solicitud)
        });

        if (!respuesta.ok) {
            throw new Error("Error al actualizar la solicitud: " + respuesta.statusText);
        }

        const actualizarSolicitud = await respuesta.json();
        return actualizarSolicitud; //Retornamos la solicitud actualizada al controller
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}