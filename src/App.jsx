import "./App.css"
import {  useState } from "react"
const App=()=>{
  const [search,setSearch]=useState("");
  const [result,setResult]=useState(null);
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  async function searchMovie(e){
    e.preventDefault();
    let apiKey="d4d1b4e9";
    let url=`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search)}`;
    try{
      setLoading(true);
      const res=await fetch(url);
      if(!res.ok) throw new Error("Movie Not Found")
        const data=await res.json();
      setResult(data);
      console.log(data);
    }
    catch(err){setError(err.message)}
    finally{
      setLoading(false);
    }
  }
  return(<>
  <div className="container">
    <h1>Movie Search App</h1>
    <form onSubmit={searchMovie}>
      <input type="search" value={search} onChange={(e)=>setSearch(e.target.value)} />
      <button >Search</button>
    </form>
    {error && <span>{error}</span>}
    {loading && <span>loading...</span>}
    <div className="movie-List">
    {result && (result.Search.map((val)=>

    <div className="movie" key={val.imdbID}>
      <img src={val.Poster} alt="image"/>
      <h2>{val.Title}</h2>
      </div>
    ))}
    </div>
    </div>
  </>)
}
export default App