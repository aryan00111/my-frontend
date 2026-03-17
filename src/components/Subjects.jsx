function Subjects() {
  const subjects = ["Math 📐", "English 📖", "EVS 🌍"];

  return (
    <section className="py-16 bg-white text-center">
      <h3 className="text-3xl font-bold text-purple-700 mb-10">Our Subjects</h3>

      <div className="grid md:grid-cols-3 gap-8 px-6">
        {subjects.map((subject, index) => (
          <div
            key={index}
            className="bg-purple-100 p-8 rounded-2xl shadow hover:scale-105 transition"
          >
            <h4 className="text-2xl font-semibold text-purple-800">
              {subject}
            </h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Subjects;
