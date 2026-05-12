import { createRoot } from 'react-dom/client'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(<App />)

// L'operatore "!" in TS si chiama "non-null assertion operator"; serve a confermare a TS la
// "non-nullità" di un metodo/elemento, in modo da non evidenziare con un errore una riga
// potenzialmente problematica. In questo caso, stiamo confermando a TS che l'elemento con id "root"
// esiste e non rischieremo un'esplosione prematura della pagina in fase di avvio.
