import { useState } from "react"

type SearchBarProps = {
    onSearch: (query: string) => void
}
/* why onSearch is a function ?  */
/* => how "lifting state up" and communication between components work. */
/* If onSearch were just a string, it would be static. A function allows the Child to "talk back" to the Parent. */

const SearchBar = ({ onSearch }: SearchBarProps) => {
    const [searchTerm, setSearchTerm] = useState('') /*INITAIL VALUE IS A STRING*/

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        onSearch(searchTerm) /* accept string  */
    }

  return (
    <>
        <form onSubmit={handleSubmit}>
            <div className={`flex text items-center gap-x-3`}>
                <input
                    type={`text`}
                    placeholder={`searching for matching images `}
                    value={searchTerm}
                    onChange={(e) => (setSearchTerm(e.target.value))}
                    className={`w-full p-2 border border-gray-300 rounded-lg 
                        focus:outline-none focus:ring-2 focus:ring-blue-200`}
                />
                <button type={`submit`} className={`bg-blue-400 px-4 py-2 rounded-lg  text-white
                    hover:bg-blue-500 transition`}>
                    Search
                </button>
            </div>
        </form>
    </>
  )
}

export default SearchBar