// A single movie item
export interface Movies {
  Title: string;   
  Year: string;  
  imdbID: string;
  Type: string; 
  Poster: string;
}

// The full search response
export default interface MoviesResults {
  Search: Movies[];
  totalResults: string;  
  Response: "True" | "False"; 
}
