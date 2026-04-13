import SearchBar from "./components/searchBar"
import { useState , useEffect } from "react";
import ImageGrid from "./components/imageGrid";

/** Pexels search API `photos` item shape (subset used by the app). */
interface PexelsPhoto {
  id: number
  width: number
  height: number
  url: string
  photographer: string
  photographer_url: string
  src: Record<string, string>
  alt?: string
}

function App() {
  const [images,setImages] = useState<PexelsPhoto[]>([]) ;/* initial value : empty array []*/
  /* [] alone is inferred as never[] or undefined[], not “array of PexelsPhoto”. Without the generic, images wouldn’t know that items have id, src, etc., and you’d lose type checking when you setImages or map over images. */
 
  const [loading,setLoading] = useState(false);

  const [error,setError] = useState<string | null>(null)
  /* either no error (= null) or return error as string */
  
  const [query,setQuery] = useState("")
  const [page,setPage] = useState<number>(1)


  const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY;
  console.log(`API PEXELS key` , PEXELS_API_KEY);
  const PEXELS_API_URL = "https://api.pexels.com/v1/search";

  const fetchingImage = async (searchQuery = "nature", pageNum = 1) => {
    const q = String(searchQuery).trim() || "nature"

    /* checking API key */
    if (!PEXELS_API_KEY) {
      console.warn(
        "Pexels: VITE_PEXELS_API_KEY is missing or empty — fetch is skipped, so you will not see the Fetch Request log."
      )
      setError("API key is missing")
      return
    }

    /* set loading to true and error to null */
    setError(null);
    setLoading(true)

    /*fetch image*/
    try{
      const response = await fetch(
        `${PEXELS_API_URL}?query=${encodeURIComponent(q)}&per_page=12&page=${pageNum}`,
        {
          headers : {
            Authorization : PEXELS_API_KEY ,
          }
        }
      )
      /* fetch(url, options) : fetch is the browser API for HTTP requests. It returns a Promise that resolves to a Response (status, headers, body). With await, your async function pauses until that response is available. */
      /* PEXELS_API_URL — base path, e.g. https://api.pexels.com/v1/search */
      /* ?query=... — search term; encodeURIComponent(searchQuery) turns spaces and special characters into safe characters for a query string (e.g. "hello world" → hello%20world) */ 
      /* &per_page=12 — ask Pexels for 12 photos per page */
      /* &page=${pageNum} — which page of results to load */
      /* final string is a normal GET URL like: https://api.pexels.com/v1/search?query=nature&per_page=12&page=1 */

      console.log("Fetch Request :" , response)

      if(!response.ok){
        throw new Error(`Error : ${response.status} , ${response.statusText}`)
      }


      /* load search image into a page */
      const data = await response.json() ;
      console.log("Fetch data : " , data)

      if(pageNum === 1){
        setImages((data.photos ?? []) as PexelsPhoto[]);
        setPage(1);
      } else {
        setImages((prevImage) => [...prevImage, ...((data.photos ?? []) as PexelsPhoto[])])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchingImage(query, page)
  }, [query, page])

  const handleSearch = (newQuery: string) => {
    if (newQuery.trim() === query) {
      // If same query, maybe we want to refresh or just do nothing.
      // But typically we should at least reset to page 1.
      if (page !== 1) setPage(1)
      else fetchingImage(newQuery, 1)
    } else {
      setQuery(newQuery)
      setPage(1)
    }
  }

  return (
    <>
      <div className={`min-h-screen bg-gray-50`}>
        <div className={`container mx-auto p-4`}>
          <h1 className={` text-4xl font-bold text-center`}>
            Image Search 
          </h1>
          <p className={`text-center text-gray-600 mb-8 `}> Powered By Pexels API </p>
          <SearchBar onSearch={handleSearch} /> {/* onSearch is a custom prop in searchBar.tsx */}
            {error && <p className="text-red-500 text-center my-4">{error}</p>}
          <ImageGrid images={images} loading={loading} />
        </div>
          
      </div>
    </>
  )
}

export default App
