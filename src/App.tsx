import "./App.css";
import { Container } from "./components/organisms/Container/styles";
import Products from "./components/organisms/Products";
import Users from "./components/organisms/Users";
import { AppProvider } from "./context";

function App() {
  return (
    <AppProvider>
      <h1>Context API vs Zustand</h1>
      <Container>
        <Users />
        <Products />
      </Container>
    </AppProvider>
  );
}

export default App;
