import logo from './logo.svg';
import './App.css';

function App() {
  let composants = [ "Composant 1", "Composant 2", "Composant 3" ];
  return (
    <div className="App">
      {composants.map(c => <p>{c}</p>)}
    </div>
  );
}

export default App;
