import TasksCard from "./cards/TasksCard";
import WeatherCard from "./cards/WeatherCard";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="layout">
      <main>
        <Header />
        <div className="grid">
          <WeatherCard />
          <TasksCard />
        </div>
      </main>
    </div>
  );
}
