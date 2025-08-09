import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar shadow-lg bg-white/80 backdrop-blur-md">
      <div className="flex items-center gap-10">
        <Link to="/">
          <p className="text-2xl font-extrabold text-gradient tracking-tight">
            Resumly
          </p>
        </Link>
        <div className="hidden md:flex gap-6">
          <Link
            to="/features"
            className="text-dark-200 hover:text-gradient font-medium"
          >
            Features
          </Link>
          <Link
            to="/pricing"
            className="text-dark-200 hover:text-gradient font-medium"
          >
            Pricing
          </Link>
          <Link
            to="/about"
            className="text-dark-200 hover:text-gradient font-medium"
          >
            About
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link
          to="/upload"
          className="primary-button w-fit shadow-md hover:primary-gradient-hover transition-all duration-200"
        >
          Upload Resume
        </Link>
        <Link
          to="/login"
          className="border border-gray-200 rounded-full px-4 py-2 font-medium text-dark-200 hover:text-gradient hover:border-primary-gradient transition-all duration-200"
        >
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
