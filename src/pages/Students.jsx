function Students() {

  const students = [
    {
      id: 1,
      name: "Naveetha T",
      department: "B.Sc Mathematics",
      email: "naveetha@gmail.com",
      status: "Placed",
    },
    {
      id: 2,
      name: "Arun Kumar",
      department: "BCA",
      email: "arun@gmail.com",
      status: "Not Placed",
    },
    {
      id: 3,
      name: "Priya",
      department: "B.Sc Computer Science",
      email: "priya@gmail.com",
      status: "Interview",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Students
      </h1>

      <div className="space-y-5 max-w-5xl mx-auto">

        {students.map((student) => (

          <div
            key={student.id}
            className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center"
          >

            <div>

              <h2 className="text-xl font-bold">
                {student.name}
              </h2>

              <p>{student.department}</p>

              <p>{student.email}</p>

            </div>

            <div className="text-right">

              <p className="font-semibold text-blue-700">
                {student.status}
              </p>

              <button className="mt-3 bg-blue-700 text-white px-5 py-2 rounded-lg">
                View Profile
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Students;