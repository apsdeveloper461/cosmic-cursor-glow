
import { useEffect } from "react";
import CursorEffect from "@/components/CursorEffect";
import Navbar from "@/components/Navbar";
import ServiceCard from "@/components/ServiceCard";
import SkillBadge from "@/components/SkillBadge";
import TimelineItem from "@/components/TimelineItem";
import TestimonialCard from "@/components/TestimonialCard";
import ContactForm from "@/components/ContactForm";
import StatBadge from "@/components/StatBadge";
import { Button } from "@/components/ui/button";
import ProjectsSection from "@/components/ProjectsSection";
import { ThemeProvider } from "@/components/theme-provider";
import AnimatedBackground from "@/components/AnimatedBackground";
import { Link } from "react-router-dom";

const Index = () => {
  const skillsByRow = [
    [
      { name: "React", percentage: 92, icon: <span className="text-lg">⚛️</span> },
      { name: "NextJS", percentage: 88, icon: <span className="text-lg">🔲</span> },
      { name: "Node", percentage: 85, icon: <span className="text-lg">🟢</span> },
      { name: "TypeScript", percentage: 90, icon: <span className="text-lg">🔷</span> },
      { name: "Figma", percentage: 88, icon: <span className="text-lg">🎨</span> },
    ],
    [
      { name: "AI Integration", percentage: 85, icon: <span className="text-lg">🤖</span> },
      { name: "TailwindCSS", percentage: 90, icon: <span className="text-lg">🌊</span> },
      { name: "Firebase", percentage: 86, icon: <span className="text-lg">🔥</span> },
      { name: "MongoDB", percentage: 84, icon: <span className="text-lg">🍃</span> },
      { name: "GraphQL", percentage: 78, icon: <span className="text-lg">📊</span> },
    ],
  ];

  useEffect(() => {
    // Set page title
    document.title = "Portfolio | Web Developer & AI Solutions Expert";
  }, []);

  return (
    <ThemeProvider defaultTheme="dark">
      <div className="min-h-screen font-sans">
        <AnimatedBackground />
        <CursorEffect />
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
              <div className="flex-1 space-y-4">
                <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl">
                  I am <span className="text-primary">Your Name</span>
                </h1>
                <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl">
                  Web Developer +<br />
                  AI-Powered<br />
                  Solutions Expert
                </h2>
                <p className="text-muted-foreground max-w-md">
                  I craft high-performing web applications and AI-integrated solutions,
                  transforming ideas into clean, functional, and feature-rich digital experiences.
                </p>
                <div className="flex gap-4 pt-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">Hire Me</Button>
                  <Button size="lg" variant="outline">Download CV</Button>
                </div>
              </div>
              <div className="flex-1 lg:flex lg:justify-end">
                <div className="relative">
                  <div className="relative z-10 overflow-hidden rounded-2xl border border-border/50 shadow-xl w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                    {/* Image can be added here */}
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <span className="text-6xl">👨‍💻</span>
                    </div>
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-primary/20 rounded-2xl -z-10"></div>
                </div>
              </div>
            </div>
            
            {/* Stats */}
            <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatBadge number="4+" label="Years of Experience" />
              <StatBadge number="50+" label="Projects Completed" />
              <StatBadge number="30+" label="Happy Clients" />
              <StatBadge number="35+" label="GitHub Repositories" />
            </div>
          </div>
        </section>

        {/* Featured Projects Section */}
        <section className="py-16 md:py-24 bg-secondary/30 dark:bg-secondary/10">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">Featured Projects</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                A selection of my most impactful and innovative work
              </p>
            </div>
            
            {/* Show only featured projects on home page */}
            <ProjectsSection />
            
            <div className="mt-10 text-center">
              <Button variant="outline" size="lg" asChild>
                <Link to="/projects">View All Projects</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">My Quality Services</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                Delivering high-quality web and AI solutions to help businesses grow
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceCard
                icon={<span className="text-xl">🎨</span>}
                number="01"
                title="Figma To Code"
                description="Convert your Figma designs to clean, responsive HTML, CSS, and React components with pixel-perfect accuracy."
              />
              <ServiceCard
                icon={<span className="text-xl">🤖</span>}
                number="02"
                title="AI-Powered Website"
                description="Implement advanced AI functionality into your websites, from chatbots to recommendation systems and content generators."
              />
              <ServiceCard
                icon={<span className="text-xl">🌐</span>}
                number="03"
                title="Full-Stack Web Development"
                description="End-to-end development for scalable web apps, from optimized front-end to secure, efficient back-end infrastructure."
              />
              <ServiceCard
                icon={<span className="text-xl">⚙️</span>}
                number="04"
                title="Custom API & Web Solutions"
                description="Create bespoke APIs and web solutions tailored to your unique business needs and specifications."
              />
              <ServiceCard
                icon={<span className="text-xl">📱</span>}
                number="05"
                title="Responsive Web Design"
                description="Build mobile-first, responsive websites that provide an optimal viewing experience across all devices."
              />
              <ServiceCard
                icon={<span className="text-xl">🚀</span>}
                number="06"
                title="Performance Optimization"
                description="Improve your website's speed, user experience, and SEO with advanced optimization techniques."
              />
            </div>
          </div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="py-16 md:py-24 bg-secondary/30 dark:bg-secondary/10">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-8">My Experience</h2>
                <div className="space-y-4">
                  <TimelineItem
                    year="2021 - Present"
                    title="FULL STACK WEB DEVELOPER"
                    organization="Startup"
                  />
                  <TimelineItem
                    year="2019 - 2021"
                    title="SENIOR FRONTEND DEVELOPER"
                    organization="Agency XYZ"
                  />
                  <TimelineItem
                    year="2018 - 2019"
                    title="JUNIOR WEB DEVELOPER"
                    organization="Tech Company"
                  />
                </div>
              </div>
              
              <div id="education">
                <h2 className="text-3xl font-bold mb-8">My Education</h2>
                <div className="space-y-4">
                  <TimelineItem
                    year="2014 - 2018"
                    title="SOFTWARE ENGINEERING"
                    organization="University XYZ"
                  />
                  <TimelineItem
                    year="2019 - 2020"
                    title="WEB DEVELOPMENT"
                    organization="Tech Institute"
                  />
                  <TimelineItem
                    year="2020 - 2021"
                    title="AI PROGRAMMING SPECIALIZATION"
                    organization="Online Course"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">My Skills</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                I use a wide range of technologies to create powerful and efficient solutions
              </p>
            </div>
            <div className="space-y-10">
              {skillsByRow.map((row, rowIndex) => (
                <div key={rowIndex} className="grid grid-cols-3 md:grid-cols-5 gap-8 justify-items-center">
                  {row.map((skill, index) => (
                    <SkillBadge
                      key={index}
                      name={skill.name}
                      percentage={skill.percentage}
                      icon={skill.icon}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 md:py-24 bg-secondary/30 dark:bg-secondary/10">
          <div className="container px-4 md:px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold">My Client's Stories</h2>
              <p className="text-muted-foreground mt-2 max-w-xl mx-auto">
                What people say about my work and professionalism
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TestimonialCard
                content="Working with this developer was a game-changer for our startup. The web app exceeded our expectations in both functionality and design."
                author="Alex Johnson"
                position="Founder, TechStart"
              />
              <TestimonialCard
                content="The integration of AI into our website has significantly improved user engagement and conversion rates. Incredibly pleased with the results!"
                author="Sarah Chen"
                position="Marketing Director"
              />
              <TestimonialCard
                content="Professional, responsive, and incredibly skilled. Delivered our complex project on time and within budget. Would definitely work with again!"
                author="Michael Brown"
                position="Product Manager"
              />
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-4">Let's work together!</h2>
                <p className="text-muted-foreground mb-8">
                  I am available for freelance projects and full-time employment. Get in touch with me.
                </p>
                <ContactForm />
              </div>
              <div className="flex flex-col justify-center">
                <div className="rounded-lg p-6 bg-card border border-border/50">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">Website</h3>
                        <p className="text-sm text-muted-foreground">www.yourwebsite.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                          <polyline points="22,6 12,13 2,6" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">Email Address</h3>
                        <p className="text-sm text-muted-foreground">contact@yourwebsite.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">Phone Number</h3>
                        <p className="text-sm text-muted-foreground">+1 (123) 456-7890</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-medium">Location</h3>
                        <p className="text-sm text-muted-foreground">City, Country</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <span className="font-bold text-xl text-primary">Portfolio</span>
              </div>
              <div className="flex items-center space-x-6">
                <a href="#services" className="text-xs md:text-sm hover:text-primary">Services</a>
                <a href="#skills" className="text-xs md:text-sm hover:text-primary">Skills</a>
                <a href="#experience" className="text-xs md:text-sm hover:text-primary">Experience</a>
                <a href="#education" className="text-xs md:text-sm hover:text-primary">Education</a>
                <a href="#testimonials" className="text-xs md:text-sm hover:text-primary">Testimonials</a>
                <a href="#contact" className="text-xs md:text-sm hover:text-primary">Contact</a>
              </div>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="#" className="text-muted-foreground hover:text-primary" aria-label="GitHub">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary" aria-label="LinkedIn">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="mt-6 text-center text-sm text-muted-foreground">
              © {new Date().getFullYear()} Your Name. All rights reserved.
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default Index;
