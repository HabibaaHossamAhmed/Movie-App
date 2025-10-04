import Lottie from "lottie-react";
import loading from "../../public/Loading.json";

const Loading = () => {
  return (
    <div className="flex justify-center items-center min-h-56 p-9 bg-white rounded-lg mt-10">
      <div className="justw-72">
        <Lottie
          animationData={loading}
          loop={true}
          style={{ width: 250, height: 200 }}
        />
      </div>
    </div>
  );
};

export default Loading;
