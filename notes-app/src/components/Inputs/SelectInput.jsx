const SelectInput = ({ formData, selectHandler, name, LabelText, values }) => {
  return (
    <div className="mb-4">
      <label className="block font-semibold" htmlFor={name}>
        {LabelText}
      </label>
      <select
        name={name}
        className="w-full p-2 border rounded-lg"
        type="text"
        value={formData.name}
        onChange={selectHandler}
      >
        {values.map((value) => (
          <option key={value} value={value}>{value}</option>
        ))}
        {/* // <option value="Medium">Medium</option>
        // <option value="Low">Low</option> */}
      </select>
    </div>
  );
};

export default SelectInput;
