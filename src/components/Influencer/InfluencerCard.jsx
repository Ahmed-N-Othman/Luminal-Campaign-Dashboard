export default function InfluencerCard({ influencer }) {
  if (!influencer) return null;

  const skills = influencer.skills || [];
  const platforms = influencer.platforms || [];

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 space-y-4">
      <div>
        <h3 className="font-semibold text-xl text-gray-900">
          {influencer.name}
        </h3>
        <p className="text-sm text-gray-500">{influencer.category}</p>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Platforms */}
      <p className="text-sm text-gray-600">
        <span className="font-medium">Platforms:</span>{" "}
        {platforms.length > 0 ? platforms.join(", ") : "Not specified"}
      </p>

      {/* Action */}
      <button className="w-full mt-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
        View Profile
      </button>
    </div>
  );
}
