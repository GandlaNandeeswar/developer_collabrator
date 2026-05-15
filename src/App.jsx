import { Link } from "react-router-dom";

function App() {

  return (

    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">

      <h1 className="text-5xl font-bold mb-10">
        Developer Collaboration Platform
      </h1>


      <div className="flex gap-6">

        <Link
          to="/login"
          className="bg-blue-500 text-white px-6 py-3 rounded"
        >
          Login
        </Link>


        <Link
          to="/register"
          className="bg-green-500 text-white px-6 py-3 rounded"
        >
          Register
        </Link>

      </div>

    </div>
  );
}

export default App;