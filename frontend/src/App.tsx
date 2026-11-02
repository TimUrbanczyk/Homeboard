import BriefingCard from "./cards/BriefingCard";
import SoccerCard from "./cards/SoccerCard";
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
          <SoccerCard />
        </div>
      </main>
    </div>
  );
}
