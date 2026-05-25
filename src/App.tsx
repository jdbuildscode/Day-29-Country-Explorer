import { useState } from "react";
import type { Country } from "./types";
import CountryCard from "./components/CountryCard";
import useFetch from "./hooks/useFetch";

function App() {
  const [search, setSearch] = useState("");

  const {
    data: countries,
    loading,
    error,
  } = useFetch<Country[]>(
    "https://restcountries.com/v3.1/all?fields=name,population,region,capital,flags,cca3",
  );

  const filtered = countries
    ? countries.filter((c) =>
        c.name.common.toLowerCase().includes(search.toLowerCase()),
      )
    : [];

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Country Explorer</h1>
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        <input
          type="text"
          placeholder="Search countries..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-gray-800 text-white rounded-lg p-3 outline-none w-full"
        />
        {loading && (
          <p className="text-center text-gray-400 text-xl">
            Loading countries...
          </p>
        )}
        {error && <p className="text-center text-red-400 text-xl">{error}</p>}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
