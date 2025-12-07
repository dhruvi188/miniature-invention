import { speed } from "./speed";
import type { HourStatus, HourBucket } from "./hourlyStatus";

export function hourlySpeed(hours = 72): HourBucket[] {
  const buckets: HourBucket[] = [];

  const relevantData = speed.slice(-(hours * 60));

  for (let i = 0; i < hours; i++) {
    const hourData = relevantData.slice(i * 60, i * 60 + 60);
    const downtime = hourData.filter(x => x.downloadSpeed < 20).length;

    let status: HourStatus = "up";

    if (downtime > 30) status = "down";
    else if (downtime >= 5) status = "warning";

    const hourStart = hourData[0]?.date ?? new Date();

    buckets.push({
      hourStart,
      status,
    });
  }

  return buckets;
}
