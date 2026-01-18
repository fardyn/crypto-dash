import { useState } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

const App = () => {
  const [notes, setNotes] = useState([]);
  return (
    <div className="mx-w-lg mx-auto mt-10 ml-7 mr-7 p-6 bg-gray-100 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">📒 Notes App</h2>
      <NoteForm notes={notes} setNotes={setNotes}></NoteForm>
      <NoteList notes={notes}></NoteList>
    </div>
  );
};

export default App;
