function SearchBar() {
  return (
    <section className="bg-white shadow-xl rounded-xl max-w-5xl mx-auto -mt-10 p-6">

      <h2 className="text-2xl font-bold text-center mb-6">
        Find Your Dream Company
      </h2>

      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="text"
          placeholder="Search Company"
          className="border border-gray-300 p-3 rounded-lg outline-none"
        />

        <input
          type="text"
          placeholder="Search Role"
          className="border border-gray-300 p-3 rounded-lg outline-none"
        />

        <button className="bg-blue-700 text-white rounded-lg hover:bg-blue-800">
          Search
        </button>

      </div>

    </section>
  );
}

export default SearchBar;