import "./App.css";
import WeatherCard from "./components/WeatherCard";
import { Container } from "@mui/joy";
function App() {
  return (
    <div
      className="App"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100vw",
      }}
    >
      <Container maxWidth="sm">
        <WeatherCard />
      </Container>
    </div>
  );
}

export default App;
