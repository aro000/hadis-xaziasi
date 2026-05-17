export interface Hadith {
  id: number;
  text: string;
  source: string;
  narrator: string;
  category: string;
}

export interface LibraryState {
  favorites: number[];
}
