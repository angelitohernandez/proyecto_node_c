//importar las librerias para la configuracion del servior
import express from "express"; //el framework
import cors from "cors"; 


import TareasRouter from "./service/TareasService.js"; 


const app = express();
app.use(cors()); //configurar los cors 
app.use(express.json()); //para que el servidor pueda entender el json


//servicio en la ruta raiz 
//para comprobar que el servicio esta funcionando
app.get("/", (req, res) =>{
    res.send("Hola mundo desde mi proyecto express")
})


app.use("/tareas",TareasRouter)


// Exportar para que lo pueda usar el index
export default app;