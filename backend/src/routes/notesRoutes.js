import express from "express"
import { createNote, deletNote, getAllNotes, updateNote, getNotebyId} from "../controller/notesController.js";
 
const router = express.Router();

router.get("/", getAllNotes); 
router.get("/:id", getNotebyId); 
router.post("/", createNote);

router.put("/:id", updateNote);

router.delete("/:id", deletNote);
    

// app.get("/api/notes", (req,res) => {
//     res.status(200).send("you got 20 notes");
// });
// app.post("/api/notes",(req,res) => {
//     res.status(201).json({message:"Notes created Sucessfully"});
// });
// app.put("/api/notes/:id",(res,req) =>{
//     res.status(201).json({messafe:"Notes Updated Sucessully"});
// });

// app.delete("/api/notes/:id", (res,req) => {
//     res.status(200).json({message: "notes deleted suscessfully"});
// }); 


// exports so can use ib other files
export default router;
