function Impact() {
  const stats = [
    {
      number: "5000+",
      label: "Students Reached",
    },
    {
      number: "100+",
      label: "Volunteers",
    },
    {
      number: "50+",
      label: "Communities",
    },
    {
      number: "24/7",
      label: "AI Guidance",
    },
  ];

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Impact Through Technology
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl shadow-lg p-8 text-center"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {stat.number}
              </h3>

              <p className="mt-3 text-gray-600">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Impact;