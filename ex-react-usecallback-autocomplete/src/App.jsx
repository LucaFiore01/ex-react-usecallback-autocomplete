import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';


function App() {

  const [query, setQuery] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  const fetchProducts = async (query) => {

    if (!query.trim()) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`https://freetestapi.com/api/v1/products?search=${query}`);
      const data = await res.json();
      setSuggestions(data);
    } catch (error) {
      console.error(error);
    }
  }

  const debouncedFetchProducts = useCallback(debounce(fetchProducts, 500), []);

  useEffect(() => {
    debouncedFetchProducts(query);
  }, [query, debouncedFetchProducts]);

  return (
    <div>
      <h1>Autocomplete</h1>
      <input type="text" placeholder='Cerca un prodotto' value={query} onChange={e => setQuery(e.target.value)} />
      {suggestions.length > 0 && (
        <div className='dropdown'>
          {suggestions.map((product,) => (
            <p key={product.id}>{product.name}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;



