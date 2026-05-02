import { useEffect, useState, useRef } from "react";
import "./style.css";
import Trash from "../../assets/trash-svgrepo-com.svg";
import api from '../../services/api'

function Home() {

  const inputTitle = useRef()
  const inputDirector = useRef()
  const inputYear = useRef()
  const inputSynopsis = useRef()

  const [movies, setMovies] = useState([])

  async function getMovies(){
    const moviesFromApi = await api.get('/api/movies/')

    setMovies(moviesFromApi.data.movies)
  }

  async function createMovies(){
    await api.post('/api/movies/', {
    title: inputTitle.current.value,
    director: inputDirector.current.value,
    year: inputYear.current.value,
    synopsis: inputSynopsis.current.value
    })

    getMovies()
  }

  async function deleteMovies(id){
    await api.delete(`/api/movies/${id}`)

    getMovies()
  }

  useEffect(() => {
    getMovies()
  }, [])

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Filmes</h1>
        <input placeholder="Filme" name="movie" type="text" ref = {inputTitle}/>
        <input placeholder="Diretor"name="director" type="text" ref = {inputDirector} />
        <input placeholder="Ano"name="year" type="number" ref = {inputYear} />
        <input placeholder="Sinopse"name="synopsis" type="text" ref = {inputSynopsis} />
        <button type="button" onClick={createMovies}>Cadastrar</button>
      </form>

      {movies.map((movie) => (
        <div key={movie.id} className="card">
          <div>
            <p>Filme: <span>{movie.title}</span></p>
            <p>Diretor: <span>{movie.director}</span></p>
            <p>Ano: <span>{movie.year}</span></p>
            <p>Sinopse: <span>{movie.synopsis}</span></p>
          </div>
          <button onClick={() => deleteMovies(movie.id)}>
            <img src={Trash} width="80" height="80" alt="" />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
