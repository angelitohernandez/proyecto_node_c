import { Router } from "express"; //para crear un conjunto de servicios

const TareasRouter = Router();

//lista que simula ser la base de datos
const tareas = [
    {
        id: 1,
        titulo: "tarea1",
        completada: false
    }
]

//contador para generar los ids de las nuevas tareas
//solo avanza, nunca baja, asi un id eliminado no se vuelve a usar y no hay duplicados
let siguienteId = 2

//funcion para validar que el id de la url sea un numero entero positivo
const idValido = (id) => /^[1-9]\d*$/.test(id)

//funcion para validar que el titulo sea un texto que no este vacio
const tituloValido = (titulo) => typeof titulo === "string" && titulo.trim() !== ""


//consultar todas las tareas
TareasRouter.get("/", (req, res) => {
    //configurar las respuestas de nuestro servicio
    res.status(200).json(tareas)
});


//consultar una tarea por id
TareasRouter.get("/:id", (req, res) => {
    //infomacion que viene en la ruta
    const id = req.params.id // extraer un dato llamado id, que viene en la url

    if (!idValido(id)) {
        return res.status(400).json({ message: "el id debe ser un numero entero positivo" })
    }

    const tarea = tareas.find(tarea => tarea.id === parseInt(id));

    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" })
    }

    res.status(200).json(tarea)
});


//registrar una tarea
TareasRouter.post("/", (req, res) => {
    //informacion que viene en el body
    const { titulo } = req.body ?? {} //solo se extrae el titulo del cuerpo de la peticion

    if (titulo === undefined || titulo === null) {
        return res.status(400).json({ message: "el titulo es obligatorio" })
    }
    if (!tituloValido(titulo)) {
        return res.status(400).json({ message: "el titulo debe ser un texto que no este vacio" })
    }

    const nuevaTarea = {
        id: siguienteId++, //se asigna el id y despues se incrementa el contador
        titulo: titulo.trim(),
        completada: false //por default siempre es false
    }

    tareas.push(nuevaTarea)

    res.status(201).json(nuevaTarea)
});


//actualizar una tarea
TareasRouter.patch("/:id", (req, res) => {
    //infomacion que viene en la ruta
    const id = req.params.id // extraer un dato llamado id, que viene en la url

    //informacion que viene en el body
    const { titulo, completada } = req.body ?? {} //extraer las propiedades de titulo y completada del cuerpo de la peticion

    if (!idValido(id)) {
        return res.status(400).json({ message: "el id debe ser un numero entero positivo" })
    }
    if (titulo === undefined || titulo === null) {
        return res.status(400).json({ message: "el titulo es obligatorio" })
    }
    if (!tituloValido(titulo)) {
        return res.status(400).json({ message: "el titulo debe ser un texto que no este vacio" })
    }
    if (completada === undefined || completada === null) {
        return res.status(400).json({ message: "la propiedad completada es obligatoria" })
    }
    if (typeof completada !== "boolean") {
        return res.status(400).json({ message: "la propiedad completada debe ser true o false" })
    }

    const tarea = tareas.find(tarea => tarea.id === parseInt(id));

    if (!tarea) {
        return res.status(404).json({ message: "Tarea no encontrada" })
    }

    //actualizar el objeto de tarea con los nuevos datos
    tarea.titulo = titulo.trim()
    tarea.completada = completada

    res.status(200).json(tarea)
})


//eliminar una tarea
TareasRouter.delete("/:id", (req, res) => {
    //infomacion que viene en la ruta
    const id = req.params.id // extraer un dato llamado id, que viene en la url

    if (!idValido(id)) {
        return res.status(400).json({ message: "el id debe ser un numero entero positivo" })
    }

    const posicion = tareas.findIndex(tarea => tarea.id === parseInt(id));

    if (posicion === -1) {
        return res.status(404).json({ message: "Tarea no encontrada" })
    }

    //quitar la tarea de la lista
    const eliminada = tareas.splice(posicion, 1)[0]

    res.status(200).json({ message: "Tarea eliminada", tarea: eliminada })
})

//para ocupar en otros archivos
export default TareasRouter;
