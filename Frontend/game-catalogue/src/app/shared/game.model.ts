export interface Game {
  id: number;
  title: string;
  genre: string;
  platform: string;
  releaseYear: number;
}

export interface GameAddEdit {
  title: string;
  genre: string;
  platform: string;
  releaseYear: number;
}
