// i componenti a funzione non presentano sostanziali differenze rispetto a JS

import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'

interface FunctionalComponentProps {
  content: string
  num?: number
}

const FunctionalComponent = function (props: FunctionalComponentProps) {
  const [name, setName] = useState('Gian')
  const [obj, setObj] = useState<null | { count: number; pets: boolean }>(null)
  // ogni tanto potrebbe capitarvi di dare un valore iniziale ad uno useState che non necessariamente
  // riflette esattamente il tipo del dato che quella variabile assumerà in futuro
  // per risolvere una situazione del genere potete assegnare alla variabile di stato un tipo
  // personalizzato o, ancora meglio, una UNIONE di tipi!

  const location = useLocation()
  const navigate = useNavigate()

  const handleClick = () => {
    setObj({
      count: 5,
      pets: true,
    })
    setName('Giorgio')
    navigate('/class')
  }

  return (
    <div className="text-center bg-warning p-3">
      <h3>Sono un FUNCTIONAL COMPONENT</h3>
      <p>Sono nella rotta "{location.pathname}"</p>
      <p>{props.content}</p>
      <p>{props.num || 0}</p>
      <p onClick={handleClick}>
        {name.toUpperCase()} - {obj?.pets}
        {/* optional chaining, concatenamento opzionale */}
        {/* altrimenti potete anche fare un ternario tipo obj ? obj.pets : '' */}
      </p>
    </div>
  )
}

export default FunctionalComponent
