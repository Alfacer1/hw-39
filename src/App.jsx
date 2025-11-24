
import "./App.css";
import Counter from "./components/StatefulComponent.jsx";
import UserInfoDisplay from "./components/StatelessComponent.jsx";

function App() {
  return (
    <>
      <UserInfoDisplay name="Олег Олегов" role="Front-end Розробник" age={45} />

      <div className="card">
        <Counter />
      </div>
    </>
  );
}

export default App;
