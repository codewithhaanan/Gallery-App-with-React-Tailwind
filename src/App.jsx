import axios from "axios";
import { useEffect, useState } from "react";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setindex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=24`,
    );
    setUserData(response.data);
  };

  useEffect(
    function () {
      getData();
    },
    [index],
  );

  let printUserData = (
    <h3 className="text-amber-400 text-xl font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse">
      Loading...
    </h3>
  );

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, id) {
      return (
        // Moved the key to the outermost element and added 'group' for hover effects
        <a
          href={elem.url}
          target="_blank"
          rel="noopener noreferrer"
          key={id}
          className="block group"
        >
          <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-amber-500/20 hover:-translate-y-2 transition-all duration-300 ease-in-out border border-gray-700">
            <div className="w-full h-48 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                src={elem.download_url}
                alt={`Photograph by ${elem.author}`}
              />
            </div>
            <div className="p-4">
              <h2 className="text-gray-200 font-medium truncate group-hover:text-amber-400 transition-colors">
                {elem.author}
              </h2>
            </div>
          </div>
        </a>
      );
    });
  }

  return (
    // Changed h-screen to min-h-screen so the background color extends when scrolling
    <div className="bg-gray-900 min-h-screen text-white font-sans selection:bg-amber-400 selection:text-black">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
          Photo Gallery
        </h1>

        {/* Changed flex to a responsive CSS Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 relative min-h-[50vh]">
          {printUserData}
        </div>

        {/* Pagination Controls */}
        <div className="flex justify-center gap-6 items-center mt-12 mb-6">
          <button
            onClick={() => {
              if (index > 1) {
                setindex(index - 1);
                setUserData([]);
              }
            }}
            disabled={index === 1}
            className="bg-amber-500 hover:bg-amber-400 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed text-gray-900 rounded-full px-6 py-2.5 font-bold shadow-md transition-all active:scale-95"
          >
            Prev
          </button>

          <h2 className="font-semibold text-lg bg-gray-800 px-4 py-2 rounded-lg border border-gray-700 shadow-inner">
            Page {index}
          </h2>

          <button
            onClick={() => {
              setindex(index + 1);
              setUserData([]);
            }}
            className="bg-amber-500 hover:bg-amber-400 text-gray-900 rounded-full px-6 py-2.5 font-bold shadow-md transition-all active:scale-95"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
