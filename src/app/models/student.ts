export interface Student {
  id: number;
  name: string;
  class: string;          // "6", "7", "8", "9"
  gender: string;         // "Male" / "Female"
  hasHobby: boolean;
  hobby?: string | null;
  favoriteSubject?: string | null;
}
