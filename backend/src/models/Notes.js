import mongoose from "mongoose";

//create a schema
//model based of the schema

// schema is the blue print 
const NoteSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }

},
{ timestamps: true} // gives createdAt,Updated At
);
const Note = mongoose.model("Note", NoteSchema); //create an objecton this

export default Note