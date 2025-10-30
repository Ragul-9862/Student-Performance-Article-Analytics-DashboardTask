const DashboardHeader = ({ title }) => (
  <header className="bg-white shadow-sm py-3 px-4 d-flex justify-content-between items-center mb-4 rounded-xl">
    <h2 className="text-xl font-bold text-gray-800">{title}</h2>
    <button
      onClick={() => {
        localStorage.removeItem('token');
        window.location.href = '/';
      }}
      className="text-sm btn btn-danger bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
    >
      Logout
    </button>
  </header>
);

export default DashboardHeader;
