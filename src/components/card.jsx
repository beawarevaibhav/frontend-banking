function Card({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300">
      
      {/* Icon */}
      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-100 text-blue-700 text-2xl">
        {icon}
      </div>

      {/* Title */}
      <h3 className="mt-4 text-lg font-semibold text-gray-800">
        {title}
      </h3>

      {/* Divider */}
      <div className="w-12 h-1 bg-gray-200 mt-2 rounded"></div>

      {/* Description */}
      <p className="mt-3 text-gray-600 text-sm">
        {description}
      </p>
    </div>
  );
}

export default Card;