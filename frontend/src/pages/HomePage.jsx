import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import NotesNotFound from '../components/NotesNotFound';
import axios from 'axios';
import api from '../libs/axios';
import toast from 'react-hot-toast';
const HomePage = () => {
  const [notes, setNotes] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () =>{
      try{
        const res = await api.get("/notes");
        // const data = await res.json
        console.log(res.data)
        setNotes(res.data)
      } catch(error){
        console.log("Error fetching notes");
        console.log(error.response);
        toast.error("Failed to load notes");
      } finally{
        setLoading(false);
      }
    }
     fetchNotes();
  }, []);
  return (
    <div className="min-h-screen"> 
    {/* //takes the entire screen */}
        <Navbar/>
          <div className='max-w-7xl mx-auto p-4 mt-6'>
          {loading && <div className='text-centered text-primary py-10'> Loading notes..... </div>}
          {notes.length ==0 &&(<NotesNotFound/>)}
          {notes.length >0 &&(
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            
              {notes.map((note)=> (
                
                
                
                   <NoteCard key={note._id} note={note} setNotes= {setNotes}/> 
                   
                   /* list of items should be displayed with a unique key,
                   {note} is a prop sending the entire object  */
               
              ))}
             
            </div>
          ) }
        </div>

      
    </div>
  )
}

export default HomePage;
