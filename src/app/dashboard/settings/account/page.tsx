function Account(){
  return(
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Account Settings</h1>

        {/* Notifications Settings Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Profile Informations</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Name</label>
              <input type="text" placeholder="John dee" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
              </input>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Email</label>
              <input type="email" placeholder="jofn.doe.@gmail.com" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
              </input>
            </div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">Security</h2>
            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Password</label>
              <input type="password" placeholder="Enter new password"  className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
              </input>
            
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Confirm password</label>
              <input placeholder="Confirm new password" type="password" className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">

              </input>
            
            </div>

          </div>

        </div>

        {/* Actions Settings */}
        
        <div className="flex justify-end space-x-4">
          <button className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            Cancel
          </button>
          <button className="px-6 py-2 text-gray-700 bg-blue-100 rounded-lg hover:bg-blue-700 transition-colors">
            Save Changes
          </button>
        </div>

      </div>
    </div>
  )
}

export default Account;