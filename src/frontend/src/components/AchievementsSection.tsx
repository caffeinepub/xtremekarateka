const images = [
  {
    src: "/assets/uploads/download-2-1.webp",
    caption: "Tournament Lineup",
  },
  {
    src: "/assets/uploads/download-3-2.webp",
    caption: "26th Karate-Do Championship — Medal Winners",
  },
  {
    src: "/assets/uploads/download-5-3.webp",
    caption: "State-Level Competition",
  },
  {
    src: "/assets/uploads/download-6-4.webp",
    caption: "Outdoor Training Session",
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-widest text-white mb-4">
            Our <span className="text-red-600">Achievements</span>
          </h2>
          <div className="h-1 w-24 bg-red-600 mx-auto mb-4" />
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Proud moments from competitions, tournaments, and training camps
            that define the XtremeKarateKa spirit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {images.map((img, index) => (
            <div
              key={img.src}
              data-ocid={`achievements.item.${index + 1}`}
              className="group relative overflow-hidden rounded-lg border border-gray-800 hover:border-red-600 transition-colors duration-300"
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                <p className="text-white text-sm font-semibold">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
