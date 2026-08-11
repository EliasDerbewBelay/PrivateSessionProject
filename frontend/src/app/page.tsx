export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col items-center gap-5">
        <h1 className="font-bold text-4xl text-center">
          Welcome To Our <span className="text-blue-700">Mini-Market</span>{" "}
          Web-Application
        </h1>
        <button className="bg-blue-700 text-white py-3 px-6 font-bold text-xl rounded-lg hover:bg-blue-500 cursor-pointer">
          Get Started
        </button>
      </div>
    </div>
  );
}
