export default function Projects() {
  const projects = [
    {
      title: "Sertifikat Penghargaan",
      description: "Juara Pertama dalam bidang keahlian RPL, dianugerahkan kepada Amira Octadella",
      image: "/sertifikat1.jpg",
      link: "#"
    },
    {
      title: "Sertifikat Penghargaan",
      description: "Dianugerahkan kepada Amira Octadella sebagai Juara 1 dalam bidang Teknik Komputer dan Jaringan",
      image: "/sertifikat2.jpg",
      link: "#"
    },
    {
      title: "Sertifikat Penghargaan",
      description: "Juara 1 dalam ajang pengembangan aplikasi dan inovasi teknologi",
      image: "/sertifikat3.jpg",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 bg-gradient-to-br from-pink-500 via-pink-200 to-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">🏆 Prestasi & Penghargaan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-6 border-2 border-pink-200 hover:shadow-xl hover:shadow-pink-200/50 hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={project.image}
                alt={`Sertifikat Penghargaan ${index + 1}`}
                className="w-full h-64 object-contain rounded-lg mb-4 hover:scale-105 transition-transform duration-300 bg-white"
              />
              <h3 className="text-xl font-semibold mb-2 text-pink-600">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition-colors group"
              >
                <span>Lihat Sertifikat</span>
                <svg 
                  className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
