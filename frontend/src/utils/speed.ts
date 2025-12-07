export type SpeedPoint = {
  date: Date;
  downloadSpeed: number;
};

function generateMetric(): SpeedPoint[] {
  const data: SpeedPoint[] = [];

  const now = new Date();
  const start = new Date();
  start.setDate(now.getDate() - 6);

  const totalMinutes = 7 * 24 * 60;

  let prev = 60 + Math.random() * 10;

  for (let i = 0; i < totalMinutes; i++) {
    const timestamp = new Date(start.getTime() + i * 60000);

    let value = prev * 0.90 + (Math.random() - 0.5) * 6;

    if (Math.random() < 0.002) {
      value += 20 + Math.random() * 25;
    }

    value += Math.sin(i / 5000) * 2;

    value = Math.max(0, Math.min(100, value));

    data.push({
      date: timestamp,
      downloadSpeed: value,
    });

    prev = value;
  }

  return data;
}

export const speed = generateMetric();