import { useState } from "react";

const NoteForm = () => {
  const [formData, setFormData] = useState({
    title: "",
    priority: "Medium",
    category: "Work",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <form className="mb-6">
      <div className="mb-4">
        <label className="block font-semibold" htmlFor="title">
          Note
        </label>
        <input
          name="title"
          className="w-full p-2 border rounded-lg"
          type="text"
          value={formData.title}
          onChange={handleChange}
        />
      </div>
      <div className="mb-4">
        <label className="block font-semibold" htmlFor="priority">
          Priority
        </label>
        <select
          name="priority"
          className="w-full p-2 border rounded-lg"
          type="text"
          value={formData.priority}
          onChange={handleChange}
        >
          <option value="High">🥇High</option>
          <option value="Medium">🥈Medium</option>
          <option value="Low">🥉Low</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block font-semibold" htmlFor="category">
          category
        </label>
        <select
          name="category"
          className="w-full p-2 border rounded-lg"
          type="text"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Work">📁 Work</option>
          <option value="Personal">🏠 Personal</option>
          <option value="Ideas">💡 Ideas</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block font-semibold" htmlFor="description">
          Description
        </label>
        <textarea
          name="description"
          className="w-full p-2 border rounded-lg"
          type="text"
          value={formData.description}
          onChange={handleChange}
        ></textarea>
      </div>
      <button className="w-full bg-purple-500 text-white py-2 rounded-lg cursor-pointer hover: bg-purple-600 ">
        Add Note
      </button>
    </form>
  );
};

export default NoteForm;
