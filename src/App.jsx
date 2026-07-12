import { useState, useEffect } from "react";
import { motion } from "framer-motion"; // مكتبة الأنيميشن
import { FaInstagram, FaTiktok, FaWhatsapp, FaDiscord, FaSun, FaMoon } from "react-icons/fa"; // مكتبة الأيقونات
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme ? savedTheme === "dark" : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-theme");
      document.body.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.add("light-theme");
      document.body.classList.remove("dark-theme");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // إعدادات الأنيميشن للظهور التدريجي (Fade-in)
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="app">
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="theme-toggle"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? "وضع العين المريح" : "وضع الجيمنج"}
      </motion.button>

      <motion.div
        className="card"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="banner-bg">
          <h1>HASHEM STORE</h1>
        </div>

        <div className="avatar-wrapper">
        <img src="/profile.jpeg" alt="Hashem Store" className="logo" />   
             </div>

        <div className="welcome-section">
          <h2>يا أهلاً وسهلاً</h2>
          <p className="welcome-msg"> 🙋🏼‍♂️ جميع روابط صفحاتي الرسمية  </p>
        </div>

        <div className="links">
          <motion.a
            variants={itemVariants}
            href="https://www.instagram.com/hashem.storree"
            target="_blank"
            rel="noopener noreferrer"
            className="link-item instagram"
          >
            <FaInstagram /> Instagram
          </motion.a>
          
          <motion.a
            variants={itemVariants}
            href="https://www.tiktok.com/@hashem.store1"
            target="_blank"
            rel="noopener noreferrer"
            className="link-item tiktok"
          >
            <FaTiktok /> TikTok
          </motion.a>
          
          <motion.a
            variants={itemVariants}
            href="https://wa.me/+962775032894"
            target="_blank"
            rel="noopener noreferrer"
            className="link-item whatsapp"
          >
            <FaWhatsapp /> WhatsApp
          </motion.a>
          
          <motion.a
            variants={itemVariants}
            href="https://discord.gg/6cxHFfSBj"
            target="_blank"
            rel="noopener noreferrer"
            className="link-item discord"
          >
            <FaDiscord /> Discord
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}

export default App;