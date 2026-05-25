import type { Country } from "../types";

interface CountryCardProps {
  country: Country;
}

function CountryCard({ country }: CountryCardProps) {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden flex flex-col">
      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-full h-40 object-cover"
      />
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-lg font-bold">{country.name.common}</h2>
        <p className="text-gray-400 text-sm">
          <span className="text-white font-medium">Population: </span>
          {country.population.toLocaleString()}
        </p>
        <p className="text-gray-400 text-sm">
          <span className="text-white font-medium">Region: </span>
          {country.region}
        </p>
        <p className="text-gray-400 text-sm">
          <span className="text-white font-medium">Capital: </span>
          {country.capital?.[0] ?? "N/A"}
        </p>
      </div>
    </div>
  );
}

export default CountryCard;
