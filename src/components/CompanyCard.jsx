function CompanyCard() {
  const companies = [
    {
      name: "TCS",
      location: "Chennai",
      openings: "25 Jobs",
    },
    {
      name: "Infosys",
      location: "Bangalore",
      openings: "18 Jobs",
    },
    {
      name: "Zoho",
      location: "Chennai",
      openings: "12 Jobs",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Companies
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {companies.map((company, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition"
          >
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl font-bold text-blue-700 mb-4">
              {company.name[0]}
            </div>

            <h3 className="text-xl font-bold">{company.name}</h3>

            <p className="text-gray-600 mt-2">{company.location}</p>

            <p className="text-blue-600 mt-3 font-semibold">
              {company.openings}
            </p>

            <button className="mt-5 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800">
              View Jobs
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CompanyCard;