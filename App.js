import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";
import { Link, animateScroll as scroll } from "react-scroll";
import { motion } from "framer-motion";

const skills = [
  "C", "Java", "Python", "JavaScript", "React.js", "Node.js",
  "DBMS", "Machine Learning", "OOPs", "DSA", "Operating Systems", "Computer Networks"
];

const projects = [
  {
    name: "JobVista – Full-Stack Job Portal",
    desc: "React.js + Spring Boot portal allowing users to search and apply for jobs, with employer posting and JWT-based authentication.",
    link: "https://github.com/shaiksaniya13"
  },
  {
    name: "Fertilizer Recommendation System",
    desc: "ML model predicting optimal fertilizers based on soil NPK and pH, using Decision Tree and Random Forest. Includes data preprocessing and visualization.",
    link: "https://github.com/shaiksaniya13"
  },
  {
    name: "Feedback Collection System",
    desc: "MERN stack web app for collecting and analyzing feedback with secure data handling and responsive UI.",
    link: "https://github.com/shaiksaniya13"
  }
];

const internships = [
  {
    title: "Web Development Intern",
    company: "Proxenix Software Solutions",
    duration: "May 2025 – July 2025",
    desc: "Developed a feedback collection system using React.js, Node.js, and MongoDB. Implemented responsive dashboards and secure data handling."
  },
  {
    title: "Machine Learning Intern",
    company: "Edunet Foundation (AICTE)",
    duration: "June 2025 – July 2025",
    desc: "Built employee salary prediction system using Python. Performed data preprocessing and visualization for analysis."
  }
];

// Animation variant
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function Portfolio() {
  return (
    <div className="font-sans bg-gray-50">

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-indigo-600 cursor-pointer" onClick={() => scroll.scrollToTop()}>Shaik Saniya</h1>
          <ul className="flex space-x-6 font-medium">
            {["home","about","education","skills","projects","internships","achievements","contact"].map(item => (
              <li key={item}>
                <Link
                  to={item}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  spy={true}
                  activeClass="text-indigo-600 border-b-2 border-indigo-600"
                  className="cursor-pointer hover:text-indigo-600"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* HERO */}
      <motion.section
        id="home"
        className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white pt-24"
      >
        <div className="text-center max-w-3xl px-4">
          {/* Animated Name */}
          <motion.h1
            className="text-5xl md:text-6xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
          >
            Shaik Saniya
          </motion.h1>

          <motion.h2
            className="text-2xl mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Full Stack Developer & ML Enthusiast
          </motion.h2>

          <motion.p
            className="mb-8 opacity-90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            Computer Science undergraduate with hands-on experience in full-stack development, ML, and algorithmic problem-solving.
          </motion.p>

          <motion.div
            className="flex justify-center gap-4 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            <Link to="projects" smooth={true} duration={500} className="bg-blue-600 px-6 py-3 rounded-lg hover:bg-blue-700 cursor-pointer">View Projects</Link>
            <a href="/resume.pdf" download className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-indigo-600">Download Resume</a>
          </motion.div>

          <motion.div
            className="flex justify-center gap-6 text-3xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            <a href="mailto:shaiksaniya356@gmail.com"><FaEnvelope /></a>
            <a href="https://linkedin.com/in/shaik-saniya-34817532a" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href="https://github.com/shaiksaniya13" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href="tel:+919701945741"><FaPhone /></a>
          </motion.div>
        </div>
      </motion.section>

      {/* ABOUT */}
      <motion.section
        id="about"
        className="max-w-6xl mx-auto px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-6">About Me</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          Motivated Computer Science undergraduate with strong foundations in DSA, full-stack development, and machine learning.
        </p>
      </motion.section>

      {/* EDUCATION */}
      <motion.section
        id="education"
        className="max-w-6xl mx-auto px-8 py-16 bg-indigo-50 rounded-2xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-6 text-indigo-700">Education</h2>
        <div className="space-y-4">
          <div className="p-4 bg-white rounded-xl shadow">
            <p className="font-semibold">B.Tech in Computer Science Engineering</p>
            <p>RGUKT Basar | 2022 – 2026 | CGPA: 8.82/10</p>
          </div>
          <div className="p-4 bg-white rounded-xl shadow">
            <p className="font-semibold">Intermediate (MPC)</p>
            <p>RGUKT Basar | 2020 – 2022 | CGPA: 7.36/10</p>
          </div>
        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        className="max-w-6xl mx-auto px-8 py-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-8">Relevant Coursework & Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map(skill => (
            <motion.div
              key={skill}
              className="bg-indigo-100 text-indigo-800 p-4 rounded-xl shadow font-semibold text-center"
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="max-w-6xl mx-auto px-8 py-20 bg-gray-50 rounded-2xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-8 text-gray-800">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map(p => (
            <motion.div
              key={p.name}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-gray-600 mt-2">{p.desc}</p>
              {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="text-blue-500 mt-3 inline-block">GitHub</a>}
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* INTERNSHIPS */}
      <motion.section
        id="internships"
        className="max-w-6xl mx-auto px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-8">Internships</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {internships.map(i => (
            <motion.div
              key={i.title}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="font-semibold">{i.title}</p>
              <p className="text-gray-600">{i.company} | {i.duration}</p>
              <p className="mt-2 text-gray-700">{i.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* ACHIEVEMENTS */}
      <motion.section
        id="achievements"
        className="max-w-6xl mx-auto px-8 py-16 bg-indigo-50 rounded-2xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-8 text-indigo-700">Achievements</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>50-day LeetCode badge for consistent problem-solving.</li>
          <li>Internship completion certificates from Proxenix and Edunet Foundation.</li>
        </ul>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="max-w-6xl mx-auto px-8 py-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl font-bold mb-6">Contact</h2>
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
          <a href="mailto:shaiksaniya356@gmail.com" className="text-blue-500 underline"><FaEnvelope className="inline mr-2"/>shaiksaniya356@gmail.com</a>
          <a href="tel:+919701945741" className="text-blue-500 underline"><FaPhone className="inline mr-2"/>+91-9701945741</a>
          <a href="https://linkedin.com/in/shaik-saniya-34817532a" target="_blank" rel="noreferrer" className="text-blue-500 underline"><FaLinkedin className="inline mr-2"/>LinkedIn</a>
          <a href="https://github.com/shaiksaniya13" target="_blank" rel="noreferrer" className="text-blue-500 underline"><FaGithub className="inline mr-2"/>GitHub</a>
        </div>
      </motion.section>

      <footer className="text-center py-8 text-gray-500">
        © 2026 Shaik Saniya
      </footer>
    </div>
  );
}
