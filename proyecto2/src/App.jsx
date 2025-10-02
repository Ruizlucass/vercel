
import { use } from 'react';
import './App.css'
import { useEffect } from 'react';

function App() {
const [query, setQuery] = useState("Sheldon");

const [gifs, setGifs] = useState([]);

useEffect(() => {
  if(!query) return
  const fetchGifs = async () => {
    try {
      const apiKey = import.meta.env.VITE_GIPHY_API_KEY;
      const url = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${query}&limit=20`;
      const response = await fetch(url);
      const data = await response.json();
      setGifs(data.data);

    } catch (error) {
      console.error("Error al obtener los Gifs:", error);
    }
  }
  fetchGifs();


},[query]); //se dispara cada vez que cambia la "query"

const handleSearch = (e) => {
  e.preventDefault();
  const searchValue = e.target.element.search.value.trim();
  if(searchValue) {
    setQuery(searchValue);
    e.target.reset();
  }
}


  return (
    <div className='App'>
      <h1>Buscador de Gifs</h1>
      <form className='search-form' onSubmit={handleSearch}>
       <input type="text" 
       name='search'
       placeholder='Buscar Gif...'
       className='search-input'
       />
          <button type='submit' className='search-button'>
            Buscar
          </button>
      </form>
    <GifList gifs={gifs}/>

    </div>
  )
}

export default App
