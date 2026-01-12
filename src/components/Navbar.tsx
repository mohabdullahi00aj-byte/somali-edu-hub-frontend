import { useAuth } from '../contexts/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <a href="/" className="text-2xl font-bold text-teal-600">
              Somali Edu Hub
            </a>
          </div>

          <div className="flex items-center space-x-6">
            <a href="/" className="text-gray-700 hover:text-teal-600">Home</a>
            <a href="/browse" className="text-gray-700 hover:text-teal-600">Browse</a>
            {user && <a href="/upload" className="text-gray-700 hover:text-teal-600">Upload</a>}
            {user && <a href="/favorites" className="text-gray-700 hover:text-teal-600">Favorites</a>}
            {user?.role === 'admin' && <a href="/admin" className="text-gray-700 hover:text-teal-600">Admin</a>}
            <a href="/contact" className="text-gray-700 hover:text-teal-600">Contact</a>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Hi, {user.name}</span>
                <a href="/profile" className="text-teal-600 hover:text-teal-700">Profile</a>
                <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex space-x-2">
                <a href="/login" className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700">Login</a>
                <a href="/register" className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600">Register</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
