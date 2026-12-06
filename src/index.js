import app from "./app.js";
import "dotenv/config"


//Extraer el valor de port del .env
const PORT =process.env.PORT


app.listen(PORT,() =>{
    console.log("el servidor inicio en el puerto "+PORT)
})


// generar un proyecto con node
// npm init -y




// npm install express dotenv cors