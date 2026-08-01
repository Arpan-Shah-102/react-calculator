import { Calculator } from './components/Calculator.jsx'
import { Routes, Route } from 'react-router-dom';
import { Nav } from './components/Nav.jsx';
import { About } from './About.jsx';
import { Page404 } from './Page404.jsx';
import './App.css'

function App() {
  return (
    <>
      <Nav />
      <div className="app">
        <Routes>
          <Route
            index
            path="/"
            element={
              <>
                <h1>React Calculator</h1>
                <Calculator />
              </>
            }
          />
          <Route
            path="/about"
            element={
              <>
                <h1>About</h1>
                <About />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <h1>404 - Page Not Found</h1>
                <Page404 />
              </>
            }
          />
        </Routes>
      </div>
    </>
  )
}

export default App
