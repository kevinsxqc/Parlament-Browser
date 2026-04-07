export interface Member {
  id: string;
  name: string;
  first_name: string;
  last_name: string;
  birthday: string | null;
  city: string;
  address: string;
  state: string;
  image: { url: string; id: string; } | null;
}