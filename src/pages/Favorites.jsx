import "../css/Favorites.css";
import { useMovieContext } from "../context/MovieContext";
import MovieCard from "../component/MovieCard";
function Favorite() {
  const { favorites } = useMovieContext();
  if (favorites) {
    return (
      <div className="favorites">
        <h2>Your Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="favorites-empty">
      <h2>No Favorite Movies Yet</h2>
      <p>Start Adding Movies To Your Favorite And They Will Apear Here!</p>
    </div>
  );
}

export default Favorite;
