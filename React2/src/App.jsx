import Contact from './components/Contact'
import Counter from './components/Counter'
import NavBar from './components/NavBar'

function App() {

  return (
    <div>
      <NavBar />
      <h1>Hey I am app</h1>
      <Contact name="Shivam" age={20} >
        Heyyyyyyyyyyyyyyyyyyyy
      </Contact>
      <Counter/>
    </div>
  )
}

export default App
