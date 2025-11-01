export default function Navbar() {
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-sm py-4 shadow-md z-50">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1 className="text-xl font-bold text-[#2575fc]">Amira_aminy</h1>
        <ul className="flex gap-6">
          <li><a href="#about" className="text-gray-700 hover:text-[#6a11cb] transition-colors">About</a></li>
          <li><a href="#projects" className="text-gray-700 hover:text-[#6a11cb] transition-colors">Projects</a></li>
          <li><a href="#contact" className="text-gray-700 hover:text-[#6a11cb] transition-colors">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
}