import Header from "./components/Header";
import NewChart from "./components/SpeedChart";
import UptimeBars from "./components/UptimeBar";
import PageCard from "./components/PageCard";

function App() {
  return (
    <div style={{ width: "100%" }}>
      <Header />
      <PageCard>
        <NewChart />
      </PageCard>

      <PageCard>
        <UptimeBars />
      </PageCard>

    </div>
  );
}

export default App;