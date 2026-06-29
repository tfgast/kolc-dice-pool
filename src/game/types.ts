export type DieColor = "white" | "red" | "black";
export type DieSize = 6 | 8 | 10 | 12;

export type Die = {
  id: string;
  ownerId: string;
  color: DieColor;
  size: DieSize;
  value: number | null;
  placedOn?: string;
};

export type Player = {
  id: string;
  name: string;
  role: string;
  dice: Die[];
};

export type Target = {
  id: string;
  name: string;
  threshold: number;
  clockMax: number;
  progress: number;
  allowedColors?: DieColor[];
  lockedBy?: string[];
  consequence?: string;
  resetEachRound?: boolean;
};

export type EventLogEntry = {
  id: string;
  message: string;
};
