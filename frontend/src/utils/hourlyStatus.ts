export type HourStatus = "up" | "warning" | "down";

export type HourBucket = {
  hourStart: Date;
  status: HourStatus;
};
