import BriefingCard from "./cards/BriefingCard";
import TasksCard from "./cards/TasksCard";
import TrainCard from "./cards/TrainCard";
import WeatherCard from "./cards/WeatherCard";
import Header from "./components/Header";

export default function App() {
  return (
    <div className="layout">
      <main>
        <Header />
        <div className="grid">
          <BriefingCard />
          <WeatherCard />
          <TasksCard />
          <TrainCard />
        </div>
      </main>
    </div>
  );
}
