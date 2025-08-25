import type React from "react"
import { PokemonClient as Pokedex, GameClient, GENERATIONS, type Pokemon } from 'pokenode-ts'
import { useEffect, useRef, useState } from "react"

type PokemonWithQuantity = Pokemon & {
  quantity: number
}

function App() {
  const [pokemon, setPokemon] = useState<PokemonWithQuantity>()
  const [capturedPokemons, setCapturedPokemon] = useState<PokemonWithQuantity[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const pokeballRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (localStorage.getItem('pokemon-list')) {
      setCapturedPokemon(JSON.parse(localStorage.getItem('pokemon-list')!))
    }
  }, [])

  useEffect(() => {
    if (isLoading) {
      pokeballRef?.current?.classList.add('animate-ping')

      return
    }

    pokeballRef?.current?.classList.remove('animate-ping')
  }, [isLoading])

  useEffect(() => {
    if (pokemon) {
      if (capturedPokemons.find(capturedPokemon => capturedPokemon.id === pokemon.id)) {
        const pokemonIdx = capturedPokemons.findIndex(capturedPokemon => capturedPokemon.id === pokemon.id)

        capturedPokemons[pokemonIdx].quantity += 1
      
        localStorage.setItem('pokemon-list', JSON.stringify(capturedPokemons))

        return
      }

      capturedPokemons.push(pokemon)
      
      localStorage.setItem('pokemon-list', JSON.stringify(capturedPokemons))
    }
  },[pokemon])

  function handleOnClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()

    const PokedexInstance = new Pokedex()
    const GameInstance = new GameClient()

    setIsLoading(true)

    GameInstance.getGenerationById(GENERATIONS.GENERATION_I)
      .then(async generation => {
        const randomPokemonId = Math.floor(Math.random() * generation.pokemon_species.length) + 1

        try {
          const randomPokemon = await PokedexInstance.getPokemonById(randomPokemonId) as PokemonWithQuantity
  
          setPokemon({
            ...randomPokemon,
            quantity: 1
          })
        } catch (err) {
          throw new Error(`${err}`)
        }
      })
      .catch(err => {throw new Error(err)})
  }

  return (
    <section className="p-4 flex gap-2">
      {pokemon ? (
        <figure>
          <img width={60} height={60} src={pokemon?.sprites?.front_default ?? ''} alt="Pokemon Sprite" />
          <figcaption>{pokemon.name}</figcaption>
        </figure>
      ) : (
        <button ref={pokeballRef} disabled={isLoading} onClick={handleOnClick} className="pokeball text-2xl w-10 h-10 border-2 rounded-full">
          <div className="bg-red-500 w-full h-5 border-b rounded-t-full"></div>
          <div className="middle-line w-full relative flex items-center justify-center">
            <div className="middle-circle absolute z-10 w-2 h-2 bg-black rounded-full flex items-center justify-center">
              <div className="middle-circle z-10 w-1 h-1 bg-white rounded-full"></div>
            </div>
          </div>
          <div className="w-full h-5 border-t rounded-b-full"></div>
        </button>
      )}
    </section>
  )
}

export default App
