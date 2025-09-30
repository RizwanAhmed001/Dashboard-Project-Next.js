function Notifications() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-8"> Notification</h1>

        {/* Notifications Settings Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Notifications Preferances</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Email Notifications</label>
              <select className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
                <option value="">Enable</option>
                <option value="">Disable</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">SMS Notofications</label>
              <select className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
                <option value="">Enable</option>
                <option value="">Disable</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600" htmlFor="">Push Notifications</label>
              <select className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500" name="" id="">
                <option value="">Enable</option>
                <option value="">Disable</option>
              </select>
            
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
  );
}

export default Notifications;
