import NotificationBell from "../components/NotificationBell";


function Dashboard() {

  return (

    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}

      <div className="bg-white shadow p-4 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>


        <div className="flex items-center gap-6">

          <NotificationBell />


          <button
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

        </div>

      </div>


      {/* DASHBOARD CARDS */}

      <div className="p-6 grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-2">
            Teams
          </h2>

          <p>
            Manage developer teams
          </p>

        </div>


        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-2">
            Projects
          </h2>

          <p>
            Track ongoing projects
          </p>

        </div>


        <div className="bg-white p-6 rounded shadow">

          <h2 className="text-xl font-bold mb-2">
            Tasks
          </h2>

          <p>
            Manage Kanban tasks
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;