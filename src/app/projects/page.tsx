export default function ProjectsPage() {
  const projects = [
    { title: "E-Commerce Website", desc: "Next.js + TailwindCSS based shop." },
    { title: "Portfolio Website", desc: "Personal branding & showcase." },
    { title: "Dashboard App", desc: "Modern admin panel with charts." },
  ];

  return (
    <div>
      <h2 className="text-4xl font-bold mb-6">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="bg-white shadow-lg p-6 rounded-xl hover:shadow-2xl transition"
          >
            <h3 className="text-2xl font-semibold mb-2 text-indigo-600">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
