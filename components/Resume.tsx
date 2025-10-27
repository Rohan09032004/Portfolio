/* eslint-disable */

import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize"; // Import sanitizer for safety
import { BookOpen, Briefcase, Code } from "lucide-react";

export default function Resume() {
  const education = [
    {
      title: "Indian Institute Of Information Technology (IIIT), Una",
      duration: "2022 — 2026",
      description: `
- Pursuing **Bachelor of Technology (B.Tech)** in Computer Science and Engineering.
- Recognized for its focus on technology and innovation, offering a curriculum aligned with industry standards.
- Current CGPA: **8.00**`,
    },
    {
      title: "Krishna Public School",
      duration: "2019-2021",
      description: `
- Focusing on core science subjects like Mathematics, Physics, and Chemistry.
- Grade: **89.8%**`,
    },
    {
      title: "City Vocational Public School",
      duration: "2008-2019",
      description: `
- Primary Education & High Schooling
- Grade: **93%**`,
    },
  ];

  const experiences = [
    {
      title: "Web Developer",
      company: "Twwios Technologies",
      duration: "2025",
      description: `
- – Designed and deployed backend RESTful APIs for the Last Minute Deals platform using Node.js and MongoDB,
 enabling seamless multi-platform access. Improved scalability and reduced API response time resulting in enhanced
 overall system performance.

- – Applied industry-standard best practices such as SOLID principles and modular architecture to write clean, maintain
able, and reusable code working with a team of about 20+ members.`,
    },
  ];

  const projects = [
    {
      title: "BookMyFlight",
      technologies: "Node.js, Express.js, MySQL, Sequelize, RabbitMQ, Bcrypt, Nodemailer",
      duration: "2025",
      description: `
- – Architected and deployed a scalable microservices-based backend using Node.js and Express.js, streamlining airline
 operations and reducing service latency by 30%.
 
 – Integrated RabbitMQ for asynchronous inter-service messaging, improving responsiveness and fault tolerance.

 – Implemented secure authentication with Bcrypt and automated email workflows using Nodemailer.

 – Developed and managed 4+ independent services with clear API contracts, enabling modular development and easier
 system maintenance.`,
    },
    {
      title: "WhatsNext",
      technologies: " React.js, Node.js, Express.js, MongoDB, Mongoose, Razorpay, JWT, Bcrypt, Nodemailer",
      duration: "2025",
      description: `
– Developed a full-stack productivity platform with a React.js frontend along with Node.js and Express.js backend to
 manage tasks, schedules, and user events.
 
 – Engineered scalable data models in MongoDB using Mongoose for optimized CRUD operations.
 
 – Implemented secure user authentication with JWT and bcrypt for token-based access control.
 
 – Built an email-based OTP verification system using Nodemailer and otp-generator to enhance account security`,

    },
   
  ];

  return (
    <div className="p-6 md:p-8 animate-fade-in">
      <header className="mb-12">
        <h2 className="text-3xl font-bold text-white mb-4 animate-slide-in">Resume</h2>
        <div className="w-12 h-1 bg-[#ffd700] rounded-full animate-scale-in"></div>
      </header>

      {/* Education Section */}
      <section className="mb-20 relative">
        <div className="flex items-center gap-4 mb-8 animate-slide-in" style={{ animationDelay: "0.1s" }}>
          <BookOpen className="text-[#ffd700] w-6 h-6" />
          <h3 className="text-2xl font-bold text-white">Education</h3>
        </div>

        <div className="absolute left-2.5 top-[4.5rem] bottom-0 w-px bg-[#333] md:left-[2.25rem]" />
        <div className="space-y-8 border-b border-[#333] pb-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="relative pl-8 md:pl-12 animate-scale-in"
              style={{ animationDelay: `${0.2 + index * 0.1}s` }}
            >
              <div className="absolute left-0 top-3 w-5 h-5 rounded-full border-4 border-[#2f2f2f] bg-[#ffd700] md:left-[1.75rem]" />
              <div className="bg-[#2f2f2f] rounded-xl p-6 border-b border-[#333]">
                <h4 className="text-l font-semibold text-white mb-1">{edu.title}</h4>
                <span className="text-[#ffd700] mb-2 block">{edu.duration}</span>
                {edu.description && (
                  <ReactMarkdown
                    className="text-gray-400 prose prose-invert"
                    rehypePlugins={[rehypeSanitize]}
                  >
                    {edu.description}
                  </ReactMarkdown>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="mb-20 relative">
        <div className="flex items-center gap-4 mb-8 animate-slide-in" style={{ animationDelay: "0.5s" }}>
          <Briefcase className="text-[#ffd700] w-6 h-6" />
          <h3 className="text-2xl font-bold text-white">Experience</h3>
        </div>

        <div className="absolute left-2.5 top-[4.5rem] bottom-0 w-px bg-[#333] md:left-[2.25rem]" />
        <div className="space-y-8 border-b border-[#333] pb-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 md:pl-12 animate-scale-in"
              style={{ animationDelay: `${0.6 + index * 0.1}s` }}
            >
              <div className="absolute left-0 top-3 w-5 h-5 rounded-full border-4 border-[#2f2f2f] bg-[#ffd700] md:left-[1.75rem]" />
              <div className="bg-[#2f2f2f] rounded-xl p-6 border-b border-[#333]">
                <h4 className="text-l font-semibold text-white mb-1">{exp.title}</h4>
                <span className="text-[#ffd700] mb-2 block">{exp.company}</span>
                <span className="text-gray-400 italic mb-2 block">{exp.duration}</span>
                {exp.description && (
                  <ReactMarkdown
                    className="text-gray-400 prose prose-invert"
                    rehypePlugins={[rehypeSanitize]}
                  >
                    {exp.description}
                  </ReactMarkdown>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="relative">
        <div className="flex items-center gap-4 mb-8 animate-slide-in" style={{ animationDelay: "0.9s" }}>
          <Code className="text-[#ffd700] w-6 h-6" />
          <h3 className="text-2xl font-bold text-white">Projects</h3>
        </div>

        <div className="absolute left-2.5 top-[4.5rem] bottom-0 w-px bg-[#333] md:left-[2.25rem]" />
        <div className="space-y-8 border-b border-[#333] pb-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative pl-8 md:pl-12 animate-scale-in"
              style={{ animationDelay: `${1.0 + index * 0.1}s` }}
            >
              <div className="absolute left-0 top-3 w-5 h-5 rounded-full border-4 border-[#2f2f2f] bg-[#ffd700] md:left-[1.75rem]" />
              <div className="bg-[#2f2f2f] rounded-xl p-6 border-b border-[#333]">
                <h4 className="text-l font-semibold text-white mb-1">{project.title}</h4>
                <span className="text-[#ffd700] mb-2 block">{project.technologies}</span>
                <span className="text-gray-400 italic mb-2 block">{project.duration}</span>
                {project.description && (
                  <ReactMarkdown
                    className="text-gray-400 prose prose-invert"
                    rehypePlugins={[rehypeSanitize]}
                  >
                    {project.description}
                  </ReactMarkdown>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}