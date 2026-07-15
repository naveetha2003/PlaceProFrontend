import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCompanies } from "../services/companyService";

function Companies() {
  const navigate = useNavigate();

  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      const data = await getCompanies();
      setCompanies(data);
    } catch (error) {
      console.log(error);
      alert("Failed to load companies");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-10">
        Companies
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {companies.length === 0 ? (
          <h2 className="text-center text-xl col-span-3">
            No Companies Found
          </h2>
        ) : (
          companies.map((company) => (
            <div
              key={company._id}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
            >
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-3xl font-bold text-blue-700 mx-auto">
                {company.name.charAt(0)}
              </div>

              <h2 className="text-2xl font-bold mt-4">
                {company.name}
              </h2>

              <p className="text-gray-600 mt-2">
                {company.location}
              </p>

              <p className="text-blue-700 mt-2 break-all">
                {company.website}
              </p>

              <button
                onClick={() => navigate(`/company/${company._id}`)}
                className="mt-5 bg-blue-700 text-white px-6 py-2 rounded-lg hover:bg-blue-800"
              >
                View Details
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Companies;