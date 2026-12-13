import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const resumeUrl = "/Himanshu_Kumar_Resume.pdf";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12">
      {/* Grid bg */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--primary)/0.03)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--primary)/0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="container relative z-10 mx-auto px-6 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left pt-4 lg:pt-0"
          >
            <p className="font-mono text-base md:text-lg text-primary mb-3">Hello, I'm</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold mb-4 tracking-tight leading-[1.1]">
              <motion.span
                className="gradient-text inline-block"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1 }
                  }
                }}
              >
                {"Himanshu Kumar".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    variants={{
                      hidden: { opacity: 0, scale: 0 },
                      visible: { opacity: 1, scale: 1 }
                    }}
                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </h1>
            <p className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-4 font-medium">
              AI/ML Engineer & Full-Stack Developer
            </p>
            <p className="max-w-xl mx-auto lg:mx-0 text-muted-foreground/85 mb-8 leading-relaxed text-base sm:text-lg">
              I build practical AI solutions for healthcare, computer vision, and web products using Python, React, FastAPI, and modern ML tools.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8">
              <Button asChild size="lg" className="w-full sm:w-auto hover:scale-105 transition-transform text-base">
                <a href="#contact">Get in Touch</a>
              </Button>
              <Button variant="outline" size="lg" asChild className="w-full sm:w-auto hover:border-primary hover:text-primary transition-all text-base">
                <a href={resumeUrl} download="Himanshu_Kumar_Resume.pdf" className="flex items-center gap-2">
                  <Download size={18} /> Download Resume
                </a>
              </Button>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-5">
              <a href="https://github.com/HimanshuKumar83" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
                <Github size={26} />
              </a>
              <a href="https://www.linkedin.com/in/himanshukumar011/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
                <Linkedin size={26} />
              </a>
              <a href="https://leetcode.com/u/Himanshu8320/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110" aria-label="LeetCode">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" className="w-[24px] h-[24px] dark:invert opacity-75 hover:opacity-100 transition-opacity" alt="LeetCode" />
              </a>
              <a href="mailto:himanshukumarsingh454@gmail.com" className="text-muted-foreground hover:text-primary transition-colors hover:scale-110">
                <Mail size={26} />
              </a>
            </div>
          </motion.div>

          {/* Profile Photo Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4, delay: 0.2 }}
            className="flex justify-center items-center py-6 lg:py-0"
          >
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 group">
              {/* Outer rotating gradient frame */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-accent to-primary animate-[spin_6s_linear_infinite] opacity-75 group-hover:opacity-100 transition-opacity blur-[2px] p-1" />
              {/* Pulsing glow layer */}
              <div className="absolute -inset-4 rounded-full bg-primary/20 animate-pulse blur-xl" />
              
              {/* Inner Photo Container */}
              <div className="absolute inset-[3px] rounded-full bg-card overflow-hidden flex items-center justify-center border-4 border-background z-10">
                <img
                  src="/profile.png"
                  alt="Himanshu Kumar Profile"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Decorative badges */}
              <motion.div 
                className="absolute top-2 -right-2 sm:top-4 sm:-right-4 bg-card border border-primary/50 text-primary px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-mono font-semibold z-20 shadow-lg shadow-primary/20 backdrop-blur-md"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                ML Engineer
              </motion.div>
              <motion.div 
                className="absolute bottom-6 -left-4 sm:bottom-10 sm:-left-6 bg-card border border-accent/50 text-accent px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-mono font-semibold z-20 shadow-lg shadow-accent/20 backdrop-blur-md"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                Python Dev
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <a href="#about" aria-label="Scroll to About section">
            <ArrowDown className="text-muted-foreground/50 hover:text-primary transition-colors" size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
