export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center">About Us</h1>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to NextElite Education Center</h2>
          <p className="text-gray-700 mb-4">
            We are dedicated to providing exceptional education and empowering students to reach their full potential.
          </p>
          <p className="text-gray-700 mb-4">
            Our mission is to create a nurturing learning environment where every student can thrive and excel.
          </p>
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Our Values</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Excellence in education</li>
            <li>Student-centered approach</li>
            <li>Innovation and creativity</li>
            <li>Community engagement</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

