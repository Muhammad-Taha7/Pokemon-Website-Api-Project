import { useEffect, useState } from "react";

export const Pokemon = () => {
  const [input, setInput] = useState("");
  const [Apidata, setApidata] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  const Api = "https://pokeapi.co/api/v2/pokemon?limit=24";

  const FetchDataFunction = async () => {
    try {
      const Response = await fetch(Api);
      if (!Response.ok) {
        throw new Error("Network response was not ok");
      }

      const Data = await Response.json();

      // har pokemon ka detail fetch karo
      const DetailedFunction = Data.results.map(async (item) => {
        const res = await fetch(item.url);
        const data = await res.json();
        return data;
      });

      const Detailed = await Promise.all(DetailedFunction);
      setApidata(Detailed);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    FetchDataFunction();
  }, []);

  // ✅ loading ke waqt spinner
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen w-full">
        <div className="w-16 h-16 border-8 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // ✅ agar error aaya
  if (error) {
    return (
      <div className="layout flex justify-center items-center min-h-screen w-full">
        <h2 className="text-5xl">404. Page Not Found</h2>
      </div>
    );
  }

  // ✅ yaha filter sahi lagana hai
  const filtered = Apidata.filter((item) =>
    item.name.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="layout">
      <div className="heading">
        <h2 className="text-center mt-5 text-3xl font-bold">Pokemon</h2>
      </div>

      <div className="input-section flex items-center justify-center mt-5">
        <input
          type="text"
          placeholder="Enter character name..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="p-3 border w-[20rem]"
        />
      </div>

      {/* cards */}
      <div className="layout grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {filtered.length > 0 ? (
          filtered.map((item, index) => (
            <div
              key={index}
              className="card bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300"
            >
              <img
                src={item.sprites.front_default}
                alt={item.name}
                className="w-24 h-24 object-contain mb-3"
              />
              <h3 className="text-xl font-bold capitalize">{item.name}</h3>
              <p className="text-gray-600 text-sm">
                Type: {item.types.map((t) => t.type.name).join(", ")}
              </p>
            </div>
          ))
        ) : (
          <div className="col-span-3 flex justify-center items-center">
            <h2 className="text-2xl font-semibold text-gray-500">
              No Pokémon Found
            </h2>
          </div>
        )}
      </div>
    </div>
  );
};
