import './App.css'
import Card from './components/Card/Card'
import Score from './components/Score/Score'
import { useState, useEffect } from "react"

function App() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [score, setScore] = useState(0)
  const [clickedIds, setClickIds] = useState([])

  const baseUrl = "https://dragonball-api.com/api/characters"

  useEffect(() => {
      const fetchData = async () => {
          try {
              const response = await fetch(baseUrl)
              if(!response.ok) {
                  throw new Error('Network error')
              }
              const result = await response.json();
              setCharacters(result.items)
              console.log(result)
          } catch (err) {
              console.error('Fetch error', err)
          } finally {
              setLoading(false)
          }
      }

      fetchData();
  }, [])

  const handleClick = (id) => {
    if(clickedIds.includes(id)) {
      setScore(0)
      setClickIds([])
    } else {
      setClickIds([...clickedIds, id])
      setScore(score + 1)
    }
    const shuffledCards = [...characters].sort(() => Math.random() - 0.5);
    setCharacters(shuffledCards)
    console.log(clickedIds)
  }
  
  if(loading) {
      return <p>Loading...</p>
  }

  return (
    <>
    <div>
      <div className='header'>
        <h1>Memory Card Game - Dragon Ball</h1>
        <Score score={score}/>
      </div>
        <div className="list">    
            {characters.map((element) => (
                <div key={element.id} className="character-card" onClick={() => handleClick(element.id)}>
                    <Card
                      name={element.name} 
                      img={element.image}
                    />
                </div>
            ))}
        </div>
    </div>
    </>
  )
}

export default App
