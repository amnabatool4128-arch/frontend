import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/jokes")
      .then((response) => {
        setJokes(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-blue-600 mb-2">Full Stack App</h1>

      <p className="text-lg text-gray-700 mb-8">
        JOKES: <span className="font-semibold">{jokes.length}</span>
      </p>

      <div className="w-full max-w-2xl space-y-4">
        {jokes.map((joke) => (
          <div
            key={joke.id}
            className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {joke.title}
            </h3>

            <p className="text-gray-600">{joke.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
