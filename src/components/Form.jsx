
import { useState } from "react";
import toast from "react-hot-toast";

const Form = ({ setFormData }) => {
  const [localData, setLocalData] = useState({
    name: "",
    email: "",
    contact: "",
    objective: "",
    education: "",
    skills: "",
    experience: "",
    projects: "",
    certifications: "",
  });

  const handleChange = (e) => {
    setLocalData({ ...localData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const required = [
      "name",
      "email",
      "contact",
      "objective",
      "education",
      "skills",
      "projects",
      "certifications",
    ];
    const missing = required.filter((field) => !localData[field]?.trim());

    if (missing.length > 0) {
      toast.error("Please fill all required fields.");
    //  alert("Please fill all required fields.");
      return;
    }
  
    setFormData(localData);
    
    toast.success("Form data saved! You can now download PDF.");
    //alert("Form data saved! You can now download PDF.");
  };


  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
    
      <input 
        type="text"
        name="name"
        placeholder="Full Name"
        value={localData.name}
        onChange={handleChange}
        className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full shadow-sm hover:bg-gray-200"
      />

    
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={localData.email}
          onChange={handleChange}
          className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full shadow-sm hover:bg-gray-200"
        />
        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={localData.contact}
          onChange={handleChange}
          className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full shadow-sm hover:bg-gray-200"
        />
      </div>

 
      {["objective", "education", "skills", "experience", "projects", "certifications"].map(
        (field) => (
          <textarea
            key={field}
            name={field}
            placeholder={
              field === "experience" ? "Experience" : field.charAt(0).toUpperCase() + field.slice(1)
            }
            value={localData[field]}
            onChange={handleChange}
            className="border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-slate-900 w-full shadow-sm hover:bg-gray-200"
          />
        )
      )}

      <button
        type="submit"
        className="bg-gray-500 hover:bg-gray-400 text-white font-semibold py-3 rounded-xl shadow-lg transition-all duration-300 "
      >
        Save Input
      </button>
    </form>
  );
};

export default Form;
