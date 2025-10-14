import Note from "../models/Notes.js";


export async function getAllNotes(req, res) {
    try{
        const notes = await Note.find().sort({createdAt : -1});// newest first 
        res.status(200).json(notes);
    }
    catch (error){
        console.error("error in the getAllNotes controller", error);
        res.status(500).json({message: "Internal Server Error:"});
    }
    
}

export async function getNotebyId (req, res){
    try{
        const getNoteById = await Note.findById(req.params.id);
        if (!getNoteById) res.json("Not a valid id");
        res.status(200).json(getNoteById);
    }
    catch(error){
        res.status(500).json({message: "Internal Servor Error"});
        console.error("error in getNotebyId Controller", error);
    }
}
export async function createNote(req, res){
    try{
        const {title,content}= req.body;
        const notes = new Note ({title,content});

        const savedNote=await notes.save();
        res.status(201).json(savedNote);


    }catch (error){
        res.status(500).json({message: "Internal Servor Error"});
        console.error("error in createNote Controller", error);
    }
    // res.status(201).json({message:"Notes created sucessfully"});
}

export async function updateNote (req, res){
    try{
        const {title,content}= req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title, content},
            {
                new: true, //gives the new notes with the updated fields
            }
        );
        if (!updatedNote) return res.status(400).json({messages:"Notes not found"});
        res.status(200).json({messages:"Notes Updated Sucessfully"});
    }
    catch (error){
        console.error("error in createNote Controller", error);
        res.status(500).json({message: "Internal Servor Error"});   

    }
}

export  async function deletNote (req, res){
    try {
        const {title, content} = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletedNote) return res.status(400).json({messages :"Notes not found"})
        res.status(200).json({message:"Notes deletedsucessfully"})  
    } catch (error){

        console.error("error in deletNote Controller", error);
        res.status(500).json({message: "Internal Servor Error"});
    }
}