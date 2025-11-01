export default function Hero() {
  return (
    <header className="min-h-screen flex items-center justify-center text-center text-gray-800 py-10 px-5 bg-gradient-to-br from-pink-500 via-pink-200 to-white">
      <div className="max-w-3xl">
        <div className="relative w-40 h-40 mx-auto mb-6">
          <img
            src="/monsterimut.png"
            alt="Foto Profil Amira"
            className="w-full h-full object-contain"
            style={{
              animation: "monsterFloat 3s ease-in-out infinite, monsterBlink 4s ease-in-out infinite"
            }}
          />
          <div className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle at center, rgba(236, 72, 153, 0.2) 0%, transparent 70%)",
              animation: "shadowPulse 3s ease-in-out infinite"
            }}
          />
        </div>
        <style jsx>{`
          @keyframes monsterFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes monsterBlink {
            0%, 45%, 55%, 100% { transform: scale(1); }
            50% { transform: scale(0.95); }
          }
          @keyframes shadowPulse {
            0%, 100% { opacity: 0.6; transform: scale(1); }
            50% { opacity: 0.4; transform: scale(0.95); }
          }
        `}</style>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-pink-400 animate-pulse">
          Selamat Datang 💖<br />
          Aku <span className="text-pink-700">Amira_aminy</span> 👋
        </h1>
        <p className="text-lg md:text-xl mb-8 text-pink-700 font-medium">
          Web Developer | UI/UX Designer | Pelajar SMK RPL | Duta Literasi | Cyber Security
        </p>
        <a
          href="#projects"
          className="inline-block bg-pink-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-pink-600 hover:shadow-lg hover:shadow-pink-200 transition-all duration-300"
        >
          ✨ Lihat Projek ✨
        </a>
      </div>
    </header>
  );
}