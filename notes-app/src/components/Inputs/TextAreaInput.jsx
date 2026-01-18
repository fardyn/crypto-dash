const TextAreaInput = ({formData, textAreaHandler}) => {
  return (
    <div className="mb-4">
      <label className="block font-semibold" htmlFor="description">
        Description
      </label>
      <textarea
        name="description"
        className="w-full p-2 border rounded-lg"
        type="text"
        value={formData.description}
        onChange={textAreaHandler}
      ></textarea>
    </div>
  );
};

export default TextAreaInput;
