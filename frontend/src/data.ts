export type Status = "occupied" | "available" | "inactive";
export interface ParkingType {
  id: number;
  user_id: number;
  parking_space: string;
  status: Status;
  date: Date;
  user?: UserType;
}
export interface UserType {
  id: number;
  name: string;
  email: string;
  license_plate: string;
}

export const PARKING_LIST: ParkingType[] = [];
