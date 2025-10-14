import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import notesRoutes from "./routes/notesRoutes.js"; 
import { connectDB } from "./config/db.js";


dotenv.config();
//console.log(process.env.MONGO_URI)

const app = express();
const PORT = process.env.PORT || 5001;


//middle ware
app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );

app.use(express.json());// it allows to parse the json body
// app.use(cors({
//     origin: "http://localhost:5173/",
// }
// ));

// prefixes and routes to notes routes
app.use("/api/notes", notesRoutes); 
connectDB().then(() =>{
    app.listen (PORT,() =>{
    console.log("Server started on PORT:", PORT);
});
});
