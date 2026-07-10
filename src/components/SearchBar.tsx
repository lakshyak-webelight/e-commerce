import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import useDebounce from "../Hooks/useDebounce";

function SearchBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const queryParam = searchParams.get("query") || "";
  const [search, setSearch] = useState(location.pathname === "/search" ? queryParam : "");

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (location.pathname === "/search") {
      setSearch(queryParam);
    } else {
      setSearch("");
    }
  }, [location.pathname, queryParam]);

  useEffect(() => {
    const query = debouncedSearch.trim();

    if (query) {
      if (queryParam !== query || location.pathname !== "/search") {
        navigate(`/search?query=${encodeURIComponent(query)}`);
      }
    } else if (location.pathname === "/search") {
      navigate("/products");
    }
  }, [debouncedSearch, navigate, location.pathname, queryParam]);

  const handleSearch = () => {
    const query = search.trim();

    if (query) {
      if (queryParam !== query || location.pathname !== "/search") {
        navigate(`/search?query=${encodeURIComponent(query)}`);
      }
    } else if (location.pathname === "/search") {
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
          className="ml-2 mr-4 cursor-pointer text-brand"
          size={18}
          onClick={handleSearch}
        />
      </InputGroup>
    </div>
  );
}

export default SearchBar;