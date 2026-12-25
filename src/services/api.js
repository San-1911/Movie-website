const api_KEY = "e6a47dda7374b639992403e4cb91a418"
const BASE_URL = "https://api.themoviedb.org/3"

export const getPopularMovies = async () => {
    const respose = await fetch(`${BASE_URL}/movie/popular?api_key=${api_KEY}`)
    const data = await respose.json()
    return data.results
}
export const searchMovies = async (query) => {
    const respose = await fetch(`${BASE_URL}/search/movie?api_key=${api_KEY}&query=${encodeURIComponent(query)}`)
    const data = await respose.json()
    return data.results
}