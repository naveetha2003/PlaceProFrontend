import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold mb-6">
          Welcome to PlacePro
        </h1>

        <p className="text-xl mb-8">
          Smart Campus Recruitment Management System
        </p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => navigate("/jobs")}
            className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Explore Jobs
          </button>

          <button
            onClick={() => navigate("/about")}
            className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-700"
          >
            Learn More
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;