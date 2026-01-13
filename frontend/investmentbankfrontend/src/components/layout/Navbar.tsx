import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { logout } from "../../features/auth/authSlice";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { role, username } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="px-6 py-4 flex justify-between items-center">
        <div className="flex gap-6 items-center">
          <Link 
            to="/dashboard" 
            className="text-xl font-bold hover:text-blue-300 transition-colors"
          >
            Deal Portal
          </Link>

          <div className="flex gap-4">
            <Link 
              to="/dashboard" 
              className="hover:text-blue-300 transition-colors"
            >
              Dashboard
            </Link>
            {role === "ADMIN" && (
              <Link 
                to="/admin/users" 
                className="hover:text-blue-300 transition-colors"
              >
                User Management
              </Link>
            )}
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="text-sm">
            <span className="text-gray-300">Welcome,</span>{" "}
            <span className="font-semibold">{username}</span>
            <span className="ml-2 px-2 py-1 bg-blue-600 rounded text-xs">
              {role}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
