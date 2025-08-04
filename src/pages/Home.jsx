import { useQuery } from "@tanstack/react-query";
import { getCryptos } from "../api/cryptoApi";
import { useState, useRef, useEffect } from "react";
import CryptoCard from "../components/CryptoCard";
import SearchBar from "../components/SearchBar";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const debounceRef = useRef();

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(debounceRef.current);
  }, [searchTerm]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cryptos"],
    queryFn: getCryptos,
    refetchInterval: 60000,
  });

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (isError)
    return <p className="text-center text-red-500">Failed to load data.</p>;

  const filteredData = data.data.filter(
    (coin) =>
      coin.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredData.map((coin) => (
          <CryptoCard key={coin.id} coin={coin} />
        ))}
      </div>
    </div>
  );
};

export default Home;
