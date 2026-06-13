function Features() {
  const features = [
    {
      title: "AI Career Guidance",
      description:
        "Get personalized career recommendations based on your interests and goals.",
    },
    {
      title: "Skill Development",
      description:
        "Discover the most important skills to learn for your dream career.",
    },
    {
      title: "Learning Roadmaps",
      description:
        "Receive structured guidance to start your learning journey.",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          How AI Helps Students
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;