
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { useState } from "react";

const Navbar = () => {
    const [activeLink, setActiveLink] = useState("home");

    const handleScroll = (id) => {
        setActiveLink(id);
        const element = document.getElementById(id);
        if (element) {
            const offset = 80; // Height of navbar + padding
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    const navLinks = [
        { title: "Home", id: "home" },
        { title: "About", id: "about" },
        { title: "Tech", id: "technologies" },
        { title: "Experience", id: "experience" },
        { title: "Projects", id: "projects" },
        { title: "Contact", id: "contact" },
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-auto">
            {/* Gradient Border Wrap */}
            <div className="rounded-full p-[1px] bg-gradient-to-r from-cyan-500/30 via-purple-500/30 to-cyan-500/30 backdrop-blur-xl">
                <div className="flex items-center justify-between md:justify-center gap-6 px-6 py-3 bg-neutral-950/80 rounded-full shadow-2xl shadow-cyan-500/10">

                    {/* Logo/Initials */}
                    <div
                        className="hidden md:block flex-shrink-0 text-white font-bold text-xl mr-2 cursor-pointer hover:text-cyan-400 transition-colors"
                        onClick={() => handleScroll("home")}
                    >
                        MA
                    </div>

                    {/* Navigation Links */}
                    <ul className="flex items-center gap-2 lg:gap-6 list-none m-0 p-0 text-sm font-medium">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => handleScroll(link.id)}
                                    className={`px-3 py-1.5 rounded-full transition-all duration-300 ${activeLink === link.id
                                            ? "bg-cyan-500/10 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                                            : "text-neutral-400 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    {link.title}
                                </button>
                            </li>
                        ))}
                    </ul>

                    {/* Social Icons */}
                    <div className="hidden md:flex items-center gap-4 ml-2 pl-4 border-l border-neutral-800">
                        <a href="https://www.linkedin.com/in/mohammad-ali-afk007/" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin className="text-xl text-neutral-400 hover:text-cyan-400 transition-colors duration-300" />
                        </a>
                        <a href="https://github.com/Muhammad-Ali-Asad" target="_blank" rel="noopener noreferrer">
                            <FaGithub className="text-xl text-neutral-400 hover:text-cyan-400 transition-colors duration-300" />
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
