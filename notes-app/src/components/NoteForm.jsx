import { useState } from "react";
import TextInput from "./Inputs/TextInput";
import SelectInput from "./Inputs/SelectInput";
import TextAreaInput from "./Inputs/TextAreaInput";

const NoteForm = ({ notes, setNotes }) => {
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  });

  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    //validation
    if (!formData.title || !formData.description) return;

    //create note object
    const newNote = {
      id: Date.now(),
      ...formData,
    };

    // add notes to state
    setNotes([newNote, ...notes]);

    //rest form data
    setFormData({
      title: "",
      priority: "Medium",
      category: "Work",
      description: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <>
      <button
        onClick={() => setIsFormVisible(!isFormVisible)}
        className="w-full bg-gray-100 border border-gray-300 text-purple-800 py-2 rounded-lg cursor-pointer hover:bg-purple-200 hover:border-purple-3000   mb-4"
      >
        {isFormVisible ? "Hide Form ✖️" : "Add New Note ➕"}
      </button>
      {
        //form
        isFormVisible && (
          <form onSubmit={handleSubmit} className="mb-6">
            <TextInput
              formData={formData}
              titleHandler={handleChange}
            ></TextInput>

            <SelectInput
              formData={formData}
              selectHandler={handleChange}
              name={"priority"}
              values={["🥇 High", "🥈 Medium", "🥉 Low"]}
              LabelText={"Priority"}
            ></SelectInput>

            <SelectInput
              formData={formData}
              selectHandler={handleChange}
              name={"category"}
              values={["📁 Work", "🏠 Personal", "💡 Idea"]}
              LabelText={"Category"}
            ></SelectInput>

            <TextAreaInput
              formData={formData}
              textAreaHandler={handleChange}
            ></TextAreaInput>

            <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover: bg-purple-600 ">
              Add Note
            </button>
          </form>
        )
      }
    </>
  );
};

export default NoteForm;
