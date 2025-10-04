import Lottie from "lottie-react";
import MovieResults from "./Components/MovieResults";
import Search from "./Components/Search";
import popcorn from '../public/BingePanda.json'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Header */}
      <div className="w-full text-center mt-10 space-y-6">
        <div className="flex flex-col items-center">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-serif underline hover:font-mono">
              Search for your favorite movie
            </span>
            <Lottie 
              animationData={popcorn} 
              loop={true} 
              style={{ width: 100, height: 100 }} 
            />
          </div>

          <div className="flex justify-center mt-4">
            <Search />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="w-full max-w-2xl ">
        <MovieResults />
      </div>
    </div>
  );
};

export default App;
