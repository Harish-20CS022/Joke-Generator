import {useState,useEffect} from "react"
import axios from "axios"
import {useSelector,useDispatch} from "react-redux"
import { fetchJoke, fetchCategories } from "./jokeSlice"  

function App() {

  const [category,setCategory] = useState("")
  const joke = useSelector(function(state){
    return state.joke.joke
  })

  const loading = useSelector((state) => state.joke.loading)
  const error = useSelector((state) => state.joke.error)
  const categories = useSelector((state) => state.joke.categories)

  const dispatch = useDispatch()

   useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])


  function handleChangeCategory(e){
    setCategory(e.target.value)
  }

  function handleFetch(){
    dispatch(fetchJoke(category))
  }

   function handleCategoryClick(cat) {
    setCategory(cat)
  }


    return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-4">Chuck Norris Joke Generator</h1>
 
        <p className="text-gray-700 text-center mb-6">
          {loading ? "Loading..." : joke}
        </p>
 
        <div className="flex gap-2 mb-3">
          <input type="text"value={category} onChange={handleChangeCategory} placeholder="Enter a category" className="flex-1 border border-gray-300 rounded px-3 py-2"/>
          <button onClick={handleFetch} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
            {category ? `Get ${category}` : "Get Random"}
          </button>
        </div>
 
        {error && (
          <p className="text-red-600 text-sm mb-3">
            Error: No jokes for category "{error}" found
          </p>
        )}
 
        {categories.length > 0 && (
          <div>
            <p className="text-sm text-gray-500 mb-2">Available categories:</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button key={cat} onClick={() => handleCategoryClick(cat)} className="bg-gray-200 text-gray-800 text-sm px-2 py-1 rounded hover:bg-gray-300">{cat}</button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
