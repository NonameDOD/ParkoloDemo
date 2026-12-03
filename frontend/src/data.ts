export type Status = "occupied" | "available" | "inactive";
export interface ParkingType {
  id: number;
  user_id: number,
  slot: string,
  status: Status,
  date: Date
}

export const PARKING_LIST: ParkingType[] = [];
