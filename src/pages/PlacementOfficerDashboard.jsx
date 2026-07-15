function PlacementDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-8">
        Placement Officer Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-lg font-semibold">
            Total Students
          </h2>

          <p className="text-4xl font-bold text-blue-700 mt-4">
            500
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-lg font-semibold">
            Companies
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-4">
            45
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-lg font-semibold">
            Active Jobs
          </h2>

          <p className="text-4xl font-bold text-purple-600 mt-4">
            30
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-lg font-semibold">
            Placements
          </h2>

          <p className="text-4xl font-bold text-red-600 mt-4">
            180
          </p>
        </div>

      </div>

    </div>
  );
}

export default PlacementDashboard;