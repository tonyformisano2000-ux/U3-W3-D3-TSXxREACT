import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Row, Col } from 'react-bootstrap'
import ClassComponent from './components/ClassComponent'
import FunctionalComponent from './components/FunctionalComponent'
import Bootstrap from './components/Bootstrap'
import { BrowserRouter, Routes, Route } from 'react-router'
import PokemonComponent from './components/PokemonComponent'

function App() {
  return (
    <BrowserRouter>
      <Container>
        <Routes>
          <Route
            path="/"
            element={
              <Row className="justify-content-center mt-3">
                <Col xs={12} md={6}>
                  <FunctionalComponent
                    content="Io sono in cima alla pagina"
                    num={5}
                  />
                  <FunctionalComponent content="Io sono più in sotto" />
                </Col>
              </Row>
            }
          />

          <Route
            path="/class"
            element={
              <Row className="justify-content-center mt-3">
                <Col xs={12} md={6}>
                  <ClassComponent content="Benvenuto nella mia app" num={5} />
                  {/* dobbiamo rendere ClassComponent in grado di PREVEDERE e ACCETTARE la nostra prop! */}
                  <ClassComponent content="sono un altro contenuto" />
                </Col>
              </Row>
            }
          />

          <Route
            path="/bootstrap"
            element={
              <Row className="justify-content-center my-3">
                <Col xs={12} md={6}>
                  <Bootstrap />
                </Col>
              </Row>
            }
          />

          <Route path="/fetch" element={<PokemonComponent />} />

          <Route
            path="*"
            element={
              <div className="text-center mt-5">
                <h2>404 - Not Found</h2>
              </div>
            }
          />
        </Routes>
      </Container>
    </BrowserRouter>
  )
}

export default App
