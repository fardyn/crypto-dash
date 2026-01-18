const TextInput = ({formData, titleHandler}) => {
    return ( 
        <div className="mb-4">
          <label className="block font-semibold" htmlFor="title">
            Note
          </label>
          <input
            onChange={titleHandler}
            name="title"
            className="w-full p-2 border rounded-lg"
            type="text"
            value={formData.title}
          />
        </div>
     );
}
 
export default TextInput;