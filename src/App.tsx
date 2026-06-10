import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedinIn, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import AnimatedBackground from './components/AnimatedBackground';
import Logo from './components/Logo';
import LinkCard from './components/LinkCard';
import './App.css';

const links = [
  {
    icon: FaInstagram,
    title: 'Instagram',
    subtitle: '@TalentShift_',
    url: 'https://www.instagram.com/talentshift_?igsh=ZzFjMnU2enBvNmNw&utm_source=qr',
  },
  {
    icon: FaLinkedinIn,
    title: 'LinkedIn',
    subtitle: 'María E. Martínez',
    url: 'https://www.linkedin.com/in/mariae-martinez-talento-ia?utm_source=share&utm_content=profile&utm_medium=member_ios',
  },
  {
    icon: FaWhatsapp,
    title: 'WhatsApp',
    subtitle: 'Escríbenos',
    url: 'https://wa.me/573043218813',
  },
  {
    icon: FaTiktok,
    title: 'TikTok',
    subtitle: '@mema.shift',
    url: 'https://www.tiktok.com/@mema.shift?_r=1&_t=ZS-976GdVdKlAz',
  },
];

function App() {
  return (
    <div className="app-container">
      <AnimatedBackground />
      <div className="content">
        <Logo />

        <motion.h1
          className="brand-name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          MUJERES <span className="shift">SHIFT</span>
        </motion.h1>

        <motion.div
          className="divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        />

        <motion.p
          className="tagline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          Comunidad de mujeres que aprenden, aplican y lideran con{' '}
          <span className="highlight">Inteligencia Artificial</span>
        </motion.p>

        <div className="links-container">
          {links.map((link, index) => (
            <LinkCard key={link.title} {...link} index={index} />
          ))}
        </div>

        <motion.p
          className="footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Juntas somos colmena <span className="bee">🐝</span>
        </motion.p>
      </div>
    </div>
  );
}

export default App;
