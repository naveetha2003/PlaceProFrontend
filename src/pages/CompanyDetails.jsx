function CompanyDetails() {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-blue-700">
          Tata Consultancy Services (TCS)
        </h1>

        <p className="text-gray-600 mt-3">
          Chennai, Tamil Nadu
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-10">

          <div>

            <h2 className="text-2xl font-bold mb-4">
              Company Information
            </h2>

            <p><strong>Founded:</strong> 1968</p>

            <p className="mt-3">
              <strong>Employees:</strong> 600,000+
            </p>

            <p className="mt-3">
              <strong>Industry:</strong> IT Services
            </p>

            <p className="mt-3">
              <strong>Website:</strong> www.tcs.com
            </p>

          </div>

          <div>

            <h2 className="text-2xl font-bold mb-4">
              Eligibility
            </h2>

            <ul className="list-disc ml-6 space-y-2">

              <li>2024 / 2025 Passout</li>

              <li>No Active Arrears</li>

              <li>Minimum 60%</li>

              <li>Good Communication Skills</li>

            </ul>

          </div>

        </div>

        <div className="mt-10">

          <h2 className="text-2xl font-bold">
            About Company
          </h2>

          <p className="mt-4 text-gray-700 leading-8">
            Tata Consultancy Services is one of the world's largest IT
            services and consulting companies. It provides software
            development, cloud computing, artificial intelligence,
            cybersecurity and digital transformation services.
          </p>

        </div>

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-4">
            Available Jobs
          </h2>

          <ul className="list-disc ml-6 space-y-2">

            <li>Frontend Developer</li>

            <li>Backend Developer</li>

            <li>Full Stack Developer</li>

            <li>Java Developer</li>

          </ul>

        </div>

        <button className="mt-10 bg-blue-700 text-white px-8 py-3 rounded-lg hover:bg-blue-800">
          View Available Jobs
        </button>

      </div>

    </div>
  );
}

export default CompanyDetails;