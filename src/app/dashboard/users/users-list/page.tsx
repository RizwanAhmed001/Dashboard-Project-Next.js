interface Users{
  id: number,
  name: string,
  email: string,
  role: string,
  status: string
}

function UserList(){

  const users: Users[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@gmail.com",
      role: "Admin",
      status: "Active"
    },
    {
      id: 2,
      name: "Jahn Smith",
      email: "jahn.smith@gmail.com",
      role: "Editor",
      status: "Inactive"
    },
    {
      id: 3,
      name: "Sam Brown",
      email: "sam.brown@gmail.com",
      role: "User",
      status: "Suspended"
    },
    {
      id: 4,
      name: "Emily Johnson",
      email: "emily.johnson@gmail.com",
      role: "Admin",
      status: "Active"
    },
    {
      id: 5,
      name: "Michael brown",
      email: "michael.brown@gmail.com",
      role: "Editor",
      status: "Inactive"
    },
    {
      id: 6,
      name: "Sarah Davis",
      email: "sarah.davis@gmail.com",
      role: "User",
      status: "Suspended"
    },
  ]
  return(
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">User List</h1>

        {/* Users Table */}

        <div className="overflow-x-auto bg-white shadow-lg rounded-lg">
          <table className="min-w-full table-auto">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {
                users.map((user) => (
                  <tr key={user.id} className="border-t hover:bg-gray-100">
                    <td className="py-4 px-4">{user.name}</td>
                    <td className="py-4 px-4">{user.email}</td>
                    <td className="py-4 px-4">{user.role}</td>

                    <td className="py-4 px-4">
                      <span className={`${user.status === "Active" ? "text-green-500" : user.status === "Inactive" ? "text-yellow-500" : "text-red-500"}`}>{user.status}</span>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <button className="px-4 py-2 mx-1 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">Edit</button>
                      <button className="px-4 py-2 mx-1 text-white bg-blue-600 rounded-lg hover:bg-blue-200 transition-colors">View</button>
                    </td>

                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )
}

export default UserList;