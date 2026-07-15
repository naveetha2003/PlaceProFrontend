import { useState } from "react";
import { addCompany } from "../services/companyService";

function AddCompany() {
  const [company, setCompany] = useState({
    name: "",
    location: "",
    website: "",
    description: "",
  });

  const handleChange = (e) => {
    setCompany({
      ...company,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addCompany(company);

      alert("Company Added Successfully!");

      setCompany({
        name: "",
        location: "",
        website: "",
        description: "",
      });

    } catch (error) {
  console.log(error);
  console.log(error.response);

  alert(error.response?.data?.message || "Failed to Add Company");
}
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-2xl">

        <h2 className="text-3xl font-bold text-center text-blue-700 mb-6">
          Add Company
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <input
            type="text"
            name="name"
            placeholder="Company Name"
            value={company.name}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={company.location}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="website"
            placeholder="Website"
            value={company.website}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="description"
            placeholder="Company Description"
            rows="5"
            value={company.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
          >
            Add Company
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddCompany;