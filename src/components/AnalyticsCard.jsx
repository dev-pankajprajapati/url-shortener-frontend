function AnalyticsCard({ title, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-xl hover:scale-105 transition">

      <h3 className="text-gray-300 text-sm">
        {title}
      </h3>

      <p className="text-4xl font-bold text-white mt-2">
        {value}
      </p>

    </div>
  );
}

export default AnalyticsCard;