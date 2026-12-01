export type Status = "Foglalt" | "Szabad";
export interface ParkingType {
  id: number;
  slot: string;
  status: Status;
}

export const PARKING_LIST: ParkingType[] = [
  {
    id: 1,
    slot: "A1",
    status: "Foglalt",
  },
  {
    id: 2,
    slot: "A2",
    status: "Foglalt",
  },
  {
    id: 3,
    slot: "A3",
    status: "Szabad",
  },
  {
    id: 4,
    slot: "A4",
    status: "Foglalt",
  },
  {
    id: 5,
    slot: "A5",
    status: "Szabad",
  },
  {
    id: 6,
    slot: "A6",
    status: "Foglalt",
  },
  {
    id: 7,
    slot: "A7",
    status: "Szabad",
  }
];