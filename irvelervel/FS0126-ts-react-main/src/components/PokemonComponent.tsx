// questo componente si occuperà di creare dei contenuti tramite dati prelevati dinamicamente
// da un'API

import { useState, useEffect } from 'react'
import { Container, Row } from 'react-bootstrap'
import PokemonCard from './PokemonCard'
import type { IPokemonObject } from '../interfaces/Pokemon'

const PokemonComponent = () => {
  const [pokemons, setPokemons] = useState<IPokemonObject[]>([])

  const getPokemons = () => {
    fetch('https://pokeapi.co/api/v2/pokedex/kanto')
      .then((response) => {
        if (response.ok) {
          return response.json()
        } else {
          throw new Error(response.status.toString())
        }
      })
      .then((data) => {
        console.log('OGGETTO POKEMON OTTENUTO', data)
        // però l'array contenente la lista dei Pokemon è in una proprietà chiamata "pokemon_entries"
        setPokemons(data.pokemon_entries)
      })
      .catch((err) => {
        console.log('Errore nel recupero Pokémon', err)
      })
  }

  useEffect(() => {
    getPokemons()
  }, [])

  return (
    <Container>
      <Row xs={1} md={2} lg={4} className="g-3">
        {pokemons.map((pokemon) => {
          return <PokemonCard pokemon={pokemon} key={pokemon.entry_number} />
        })}
      </Row>
    </Container>
  )
}

export default PokemonComponent
