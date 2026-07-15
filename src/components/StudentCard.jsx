function StudentCard({ student }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center">

      <div>

        <h2 className="text-xl font-bold">
          {student.name}
        </h2>

        <p>{student.department}</p>

        <p>{student.email}</p>

      </div>

      <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">
        View Profile
      </button>

    </div>
  );
}

export default StudentCard;