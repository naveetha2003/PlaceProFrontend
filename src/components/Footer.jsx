import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">PlacePro</h2>
          <p className="mt-3 text-gray-400">
            Smart Campus Recruitment Management System.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>

          <ul className="space-y-2">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/companies">Companies</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>

          <p>Email: support@placepro.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Chennai, Tamil Nadu</p>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>

          <p>LinkedIn</p>
          <p>GitHub</p>
          <p>Instagram</p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-400">
        © 2026 PlacePro. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;