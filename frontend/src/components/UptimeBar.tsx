import "../styles/UptimeBar.css";
import { hourlySpeed } from "../utils/hourlySpeed";
import { useState } from "react";

const UptimeBars = () => {
  const [hours, setHours] = useState(24);
  const buckets = hourlySpeed(hours);

  return (
    <div className="uptime-card">

      <div className="uptime-top-row">
        <div className="uptime-header-title">API</div>

        <select
          className="uptime-select"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        >
          <option value={6}>Past 6 hours</option>
          <option value={12}>Past 12 hours</option>
          <option value={24}>Past 24 hours</option>
          <option value={72}>Past 72 hours</option>
        </select>
      </div>

      <div className="uptime-status-row">
        <span className="uptime-status">Operational</span>
      </div>

      <div
        className="uptime-bars"
        style={{
          gridTemplateColumns: `repeat(${hours}, 1fr)`, gap: "8px"
        }}
      >
        {buckets.map((b, i) => (
          <div
            key={i}
            className={`uptime-bar ${b.status}`}
            title={`${b.hourStart.toLocaleString()} - ${b.status.toUpperCase()}`}
          />
        ))}
      </div>

      <div className="uptime-footer">
        <span>{hours} hours ago</span>
        <span>—</span>
        <span>Today</span>
      </div>
    </div>
  );
};

export default UptimeBars;
