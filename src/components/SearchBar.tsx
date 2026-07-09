import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useDebounce from "../Hooks/useDebounce";

function SearchBar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const debouncedSearch = useDebounce(search, 500);


  useEffect(() => {
    const query = debouncedSearch.trim();

    if (query) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    }
  }, [debouncedSearch, navigate]);


  const handleSearch = () => {
    const query = search.trim();

    if (query) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    } else {
      navigate("/products");
    }
  };


  return (
    <div className="hidden w-56 md:block lg:w-72">
      <InputGroup>
        <InputGroupInput
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSearch();
            }
          }}
        />

        <Search
          className="ml-2 mr-4 cursor-pointer text-blue-600"
          size={18}
          onClick={handleSearch}
        />
      </InputGroup>
    </div>
  );
}

export default SearchBar;