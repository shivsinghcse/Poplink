import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="select-none min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4 text-white">
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg w-full"
      >
        {/* 404 Number */}
        <h1 className="text-[120px] font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 drop-shadow-lg">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mt-2">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="mt-4 text-gray-300">
          The page you're looking for doesn't exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition shadow-lg"
          >
            Go Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 rounded-xl border border-gray-500 hover:bg-gray-700 transition"
          >
            Go Back
          </button>
        </div>

        {/* Decorative Glow */}
        <div className="absolute inset-0 -z-10 blur-3xl opacity-20 bg-gradient-to-r from-blue-500 to-purple-500"></div>
      </motion.div>
    </div>
  );
};

export default NotFound;