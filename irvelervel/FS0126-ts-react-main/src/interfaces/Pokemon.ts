// qui ci metto solamente le interfacce che intendo condividere tra più componenti

export interface IPokemonObject {
  entry_number: number
  pokemon_species: PokemonSpecies
}

export interface PokemonSpecies {
  name: string
  url: string
}
