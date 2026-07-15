import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

// Layout
import StudentLayout from "./layout/StudentLayout";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import StudentDashboard from "./pages/StudentsDashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import AppliedJobs from "./pages/AppliedJobs";
import Profile from "./pages/Profile";
import Companies from "./pages/Companies";
import CompanyDetails from "./pages/CompanyDetails";

import RecruiterDashboard from "./pages/RecruiterDashboard";
import AddJob from "./pages/AddJob";
import ManageJobs from "./pages/ManageJobs";
import Applicants from "./pages/Applicants";
import AddCompany from "./pages/AddCompany";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Public Routes */}

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />



        {/* Student Routes */}

        <Route element={<StudentLayout />}>

          <Route
            path="/student-dashboard"
            element={<StudentDashboard />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/jobs"
            element={<Jobs />}
          />

          <Route
            path="/job/:id"
            element={<JobDetails />}
          />

          <Route
            path="/companies"
            element={<Companies />}
          />

          <Route
            path="/company/:id"
            element={<CompanyDetails />}
          />

          <Route
            path="/applied-jobs"
            element={<AppliedJobs />}
          />

        </Route>



        {/* Recruiter Routes */}

        <Route
          path="/recruiter-dashboard"
          element={<RecruiterDashboard />}
        />

        <Route
          path="/add-job"
          element={<AddJob />}
        />

        <Route
          path="/manage-jobs"
          element={<ManageJobs />}
        />

        <Route
          path="/applicants/:id"
          element={<Applicants />}
        />
        <Route
  path="/add-company"
  element={<AddCompany />}
/>

      </Routes>

    </>
  );
}

export default App;