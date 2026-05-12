// creiamo un componente a classe in TS e vediamo se ci sono differenze!

import { Component } from 'react'

// devo andare a tipizzare l'oggetto delle PROPS di questo class component
// vado a creare un'INTERFACE

interface ClassComponentProps {
  // questo è il modello dell'oggetto "this.props"
  content: string
  num?: number
  // num ha il punto di domanda perchè è una prop opzionale, ClassComponent può venire montato anche senza!
}

class ClassComponent extends Component<ClassComponentProps> {
  // in quest'ultima revisione di TS non c'è più bisogno di tipizzare a mano l'oggetto state
  // in quanto grazie alla miracolosa type inference TS capisce in autonomia la forma di questo oggetto
  // senza bisogno di specificarla a mano tramite interfaccia; in caso andrebbe inserita come SECONDO
  // generic di Component
  state = {
    name: 'Gian',
  }

  handleClick = () => {
    this.setState({
      name: 'Giorgio',
    })
  }

  render() {
    return (
      <div className="text-center bg-info p-2">
        <h3>Componente a CLASSE</h3>
        <p>{this.props.content}</p>
        <p>Conteggio: {this.props.num || 0}</p>
        <p onClick={this.handleClick}>{this.state.name}</p>
      </div>
    )
  }
}

export default ClassComponent
