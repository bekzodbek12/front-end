// API (Application Programming Interface) it is way to make two programms communicate with each other
//We mostly use Rest Api
const express = require("express");
//express is a frameowrk which is used to make the job with server much easier

const { connect } = require("mongoose");
//connect is a mehtod which is used to connect with a data base, mongoose is a library which makes working with the monogdb easier

const cors = require("cors");
//cors=>Cross-Origin Resource Sharing, it is a library for node js
/* 
when frontend sends a request, on default browser blocks the requests from frontend, because the domen an the port are not the same: for example port 3000 and domen 5173 and browser doesnt believe on other sites. However when we use cors() "Access-Control-Allow-Origin: * "which means - allow all any site to send me requests, but if we want to limit, we do:app.use(cors({
  origin: 'http://localhost:5173'
}));  
here we put the exact address
*/

require("dotenv").config();
//Dotenv is a library, which helps to protect secret details of the server like passwords and so on, it has the access to the other files, the usage will be below.

const app = express();
//we take express as a variable

// Middleware
app.use(express.json());
//it allows to read the json files that are coming from frontend, because on default express cannot read json files
app.use(cors());
//using cors(allowing all the domamins)

// Database connecttion
async function connectToDb() {
  try {
    await connect(process.env.MONGO_URL);
    //here we are using our dotenv, it allowed us to receive the url that was created in .env file.
    //Process is a node js method that contains all the environment variables, environament variable are the variables that are from .env
    console.log("MongoDB is connected !");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
  }
}
connectToDb();

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
//this is the code that runs the server, listen is a method from express which allows the server to see or listen the cahnges in the exact port. Listen(port, callback function)



//Routes
const { users } = require("./routes/usersRoute");
const {edu} = require("./routes/eduRoute")
const {car} = require("./routes/carRoute")
const {house} = require("./routes/houseRoute")
app.use("/users", users);
app.use("/", users);
app.use("/edu", edu)
app.use("/cars",car)
app.use("/house", house)





const swaggerJsdoc = require("swagger-jsdoc")
const swaggerUi = require("swagger-ui-express")

const swaggerOptions = {
  definition: { 
    openapi: "3.0.0",
    info: {
      title: "Express API with Swagger",
      version: "1.0.0",
      description: "API doc using Swagger"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: ["./routes/*.js"]
}

const swaggerDocs = swaggerJsdoc(swaggerOptions)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs))
