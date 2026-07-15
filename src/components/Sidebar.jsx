import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-6">

      <h1 className="text-2xl font-bold mb-8">
        PlacePro
      </h1>

      <div className="flex flex-col gap-4">

        <Link to="/student-dashboard">Dashboard</Link>

        <Link to="/profile">Profile</Link>

        <Link to="/jobs">Jobs</Link>

        <Link to="/applied-jobs">Applied Jobs</Link>

        <Link to="/resume-upload">Resume</Link>

        <Link to="/">Logout</Link>

      </div>

    </div>
  );
}

export default Sidebar;