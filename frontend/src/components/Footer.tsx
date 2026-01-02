import { FaInstagram, FaLinkedin, FaFacebook, FaTwitter } from "react-icons/fa";
import logo from '../assets/logo.png'

const Footer = () => {
    const socialLinks = [
        { name: 'twitter', url: 'https://twitter.com' },
        { name: 'facebook', url: 'https://facebook.com' },
        { name: 'linkedin', url: 'https://linkedin.com' },
        { name: 'instagram', url: 'https://instagram.com' },
    ];
    return (
        <footer className="glass-strong mt-20 border-t border-white/10 p-6">
            <div className="container py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <img src={logo} alt="logo" className="w-16 h-16" />
                        </div>
                        <p className="text-text-secondary text-sm mb-4 max-w-md">
                            Your trusted source for the latest news and updates from across the Global Capability Centers(GCC).
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    className="w-9 h-9 rounded-lg bg-bg-tertiary hover:bg-accent-blue flex items-center justify-center transition-colors"
                                    aria-label={social.name}
                                >
                                    {social.name === 'twitter' && <FaTwitter />}
                                    {social.name === 'facebook' && <FaFacebook />}
                                    {social.name === 'linkedin' && <FaLinkedin />}
                                    {social.name === 'instagram' && <FaInstagram />}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Contact</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Advertise</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Careers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">Disclaimer</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-2 border-t border-white/5">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-sm text-text-muted">
                            © 2025 GCC News. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
