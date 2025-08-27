import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-dark text-light text-center py-4 mt-4">
            <div className="container">
                <div className="mb-3">
                    <a href="https://www.linkedin.com/in/aditya-yadav-46a09924b" target="_blank" rel="noreferrer" className="text-light mx-3">
                        <FaLinkedin size={24} />
                    </a>
                    <a href="https://github.com/aaditya2002ac" target="_blank" rel="noreferrer" className="text-light mx-3">
                        <FaGithub size={24} />
                    </a>
                    <a href="mailto:adityaydv8696@gmail.com" className="text-light mx-3">
                        <FaEnvelope size={24} />
                    </a>
                </div>
                <p className="mb-1">Built by <strong>Aditya Yadav</strong></p>
                <p className="mb-0">Powered by <a href="https://newsapi.org" target="_blank" rel="noreferrer" className="text-decoration-none text-info">News API</a></p>
            </div>
        </footer>
    )
}

export default Footer;
