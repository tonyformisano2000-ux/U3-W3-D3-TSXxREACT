import { Col, Card, Button } from 'react-bootstrap'
import type { IPokemonObject } from '../interfaces/Pokemon'

interface PokemonCardProps {
  pokemon: IPokemonObject
}

const PokemonCard = function (props: PokemonCardProps) {
  return (
    <Col>
      <Card>
        <Card.Img
          variant="top"
          src={`https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${props.pokemon.entry_number.toString().padStart(3, '0')}.png`}
        />
        <Card.Body>
          <Card.Title>
            {props.pokemon.pokemon_species.name.slice(0, 1).toUpperCase() +
              props.pokemon.pokemon_species.name.slice(1)}
          </Card.Title>
          <Card.Text>
            {props.pokemon.entry_number} - {props.pokemon.pokemon_species.url}
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
    </Col>
  )
}

export default PokemonCard
