function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200">
      <div className="bg-white p-10 rounded-xl shadow-lg text-center max-w-lg w-full">
        <h1 className="text-4xl font-bold text-indigo-700 mb-4">Welcome to the Homepage</h1>
        <p className="text-gray-600 mb-6">This is a simple homepage UI. You can customize this page as you like for your project.</p>
        <button className="px-6 py-2 rounded bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">Get Started</button>
      </div>
    </div>
  );
}

export default Home;
