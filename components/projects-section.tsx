'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FolderGit2, ExternalLink, Github, Terminal, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getProjectsData, ProjectItem } from '@/app/actions/projects';

type ProjectType = 'all' | 'cyber' | 'ai' | 'web';

// ProjectItem interface imported from actions


export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState<ProjectType>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const [projectsList, setProjectsList] = useState<ProjectItem[]>([
    {
      title: 'Majo Engineering – Business Website',
      category: ['web'],
      description: 'Multi-page construction firm website with portfolio & WhatsApp integration.',
      longDescription: 'Built a multi-page website for a construction firm, including service listings, a project portfolio, FAQs, and WhatsApp-integrated inquiry and emergency contact features.',
      techStack: ['Web Development', 'Responsive UI', 'WhatsApp Integration'],
      githubUrl: '',
      liveUrl: 'https://majoengineering.lk',
      status: 'Jun 2026',
      color: 'energy-blue'
    },
    {
      title: 'AI-BusBook – Bus Travel Aggregator',
      category: ['web', 'ai'],
      description: 'AI-assisted bus ticket search & route ranking platform for Sri Lanka.',
      longDescription: 'Built an AI-assisted bus ticket search platform for Sri Lanka. Aggregates schedules from multiple providers and uses natural-language query parsing to rank routes by cost and travel time.',
      techStack: ['Next.js', 'Supabase', 'PostgreSQL', 'AI Parsing'],
      githubUrl: '',
      liveUrl: 'https://busbook.site',
      status: 'Mar 2026',
      color: 'energy-violet'
    },
    {
      title: 'Jayaweera Tyre Traders – Product Catalogue',
      category: ['web'],
      description: 'Product catalogue for 20+ tyre brands with vehicle-based recommendations.',
      longDescription: 'Built a product catalogue for a tyre distributor representing more than 20 brands, including a vehicle-based tyre recommendation tool and an inquiry form.',
      techStack: ['Cloudflare Workers', 'Web Development', 'Recommendation Tool'],
      githubUrl: '',
      liveUrl: 'https://avidz.lk',
      status: 'Ongoing',
      color: 'energy-teal'
    },
    {
      title: 'Yash Blooms & Threads – E-commerce Catalogue',
      category: ['web'],
      description: 'Categorised e-commerce catalogue with image galleries & WhatsApp integration.',
      longDescription: 'Built an e-commerce catalogue with categorised product browsing, image-optimised galleries, and Facebook and WhatsApp integration.',
      techStack: ['Next.js', 'Image Optimization', 'WhatsApp Integration'],
      githubUrl: '',
      liveUrl: 'https://avidz.lk',
      status: 'Ongoing',
      color: 'energy-gold'
    },
    {
      title: 'Transformer-Based Cyber Response Agent',
      category: ['ai', 'cyber'],
      description: 'Optimizing Cyber Security Response Actions using SecBERT & PPO (Final Year Research).',
      longDescription: 'Researching a transformer-based intelligent agent that combines SecBERT context encoding with Proximal Policy Optimization (PPO) reinforcement learning to optimize automated cybersecurity incident response decisions across five MITRE ATT&CK tactic categories. Processes multi-source SIEM, endpoint, and network telemetry in a simulated SOC environment and evaluates against rule-based SOAR, DQN, and LLM-only baselines using MTTR, containment success rate, and false positive rate.',
      techStack: ['SecBERT', 'PPO', 'PyTorch', 'MITRE ATT&CK', 'SIEM'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Jan 2026 - Present',
      color: 'energy-violet'
    },
    {
      title: 'AI Web Crawler & Vulnerability Scanner v2.0',
      category: ['cyber', 'ai'],
      description: 'Playwright & AI-powered web security scanner for SQLi, XSS, and CSP issues.',
      longDescription: 'Originally developed as a Bash script to crawl webpages and detect insecure forms, external script loading, and missing Content Security Policies. Rebuilt into a Python tool using Playwright, enabling it to scan modern JavaScript-heavy websites and detect vulnerabilities like SQLi, XSS, and insecure forms, with AI-assisted validation to reduce false positives.',
      techStack: ['Python', 'Playwright', 'Bash', 'AI Validation', 'Web Security'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Mar 2026',
      color: 'energy-teal'
    },
    {
      title: 'CVE Triage & Patch Recommendation Agent',
      category: ['ai', 'cyber'],
      description: 'AI-driven vulnerability ingestion, prioritization, and patch recommendation.',
      longDescription: 'Developed an AI-driven agent that ingests CVE data from NVD, Nessus, and Shodan, normalizes and prioritizes vulnerabilities, and generates actionable patch recommendations. Secured the workflow with input validation, sandboxing, and rate limiting.',
      techStack: ['Python', 'NVD', 'Nessus', 'Shodan', 'AI Agents'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Jul 2026',
      color: 'energy-blue'
    },
    {
      title: 'ML Intrusion Detection System',
      category: ['ai', 'cyber'],
      description: 'Real-time Machine Learning Intrusion Detection System.',
      longDescription: 'Developed a real-time network intrusion detection system that combines Supervised (Random Forest) and Unsupervised (Autoencoder) machine learning to detect both known and zero-day attacks. Features live packet capture, real-time classification, and explainable AI visualization.',
      techStack: ['Python', 'Random Forest', 'Autoencoder', 'Explainable AI'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Dec 2025 - Feb 2026',
      color: 'energy-violet'
    },
    {
      title: 'Yaloo – Digital Gift Card Platform',
      category: ['web'],
      description: 'Full-stack digital gifting & QR redemption platform (Enigma Solutions).',
      longDescription: 'Developed a full-stack digital gifting solution that digitizes retail voucher sharing and in-store QR redemption for major brands across Sri Lanka. Built responsive user interfaces with Flutter supporting Sinhala, Tamil, and English, designed scalable domain microservices using NestJS and MySQL, and integrated Dialog Genie payment gateway for seamless LKR checkouts.',
      techStack: ['Flutter', 'NestJS', 'MySQL', 'Dialog Genie', 'Microservices'],
      githubUrl: '',
      liveUrl: '',
      status: 'Sep 2025',
      color: 'energy-gold'
    },
    {
      title: 'Edura – School Management & ERP Platform',
      category: ['web'],
      description: 'Production school ERP platform across 10 major schools in Mozambique.',
      longDescription: 'Engineered and deployed a production school ERP platform rolled out across 10 major schools in Mozambique (associated with Enigma Solutions). Built automated grading workflows, fee tracking, biometric attendance, and multi-role portals (Admin/Teacher/Student) using PHP (CodeIgniter), MySQL, JavaScript, and Bootstrap.',
      techStack: ['PHP', 'CodeIgniter', 'MySQL', 'JavaScript', 'Bootstrap'],
      githubUrl: '',
      liveUrl: '',
      status: 'Oct 2025',
      color: 'energy-blue'
    },
    {
      title: 'JamHub',
      category: ['web'],
      description: 'Real-time Collaborative Music Platform.',
      longDescription: 'Developed a web platform that enables real-time collaborative music sessions where multiple users can create or join jam rooms and play virtual instruments together with low-latency audio interaction using WebAudio API, WebSockets, TypeScript, and React.',
      techStack: ['TypeScript', 'WebAudio', 'WebSockets', 'React'],
      githubUrl: 'https://github.com/avidzcheetah/JamHub',
      liveUrl: '',
      status: 'Feb 2026',
      color: 'energy-teal'
    },
    {
      title: 'EngNext',
      category: ['web'],
      description: 'Campus Recruitment & Talent Acquisition Platform.',
      longDescription: 'Architected and maintained a production recruitment platform live for 2 years as the official portal for university Career Fairs (2025 & 2026). Developed role-based dashboards for students, companies, and admins to streamline job applications, screening, and candidate pipelines using React.js, Node.js, and MongoDB.',
      techStack: ['React.js', 'Node.js', 'MongoDB', 'REST APIs'],
      githubUrl: 'https://github.com/avidzcheetah/EngNext',
      liveUrl: '',
      status: 'Aug 2025 - Aug 2026',
      color: 'energy-blue'
    },
    {
      title: '5G Network Slicing Performance Simulator',
      category: ['cyber'],
      description: 'Interactive MATLAB-based 5G network slicing & scheduling simulator.',
      longDescription: 'Developed a MATLAB-based 5G network slicing simulator with an interactive graphical interface for configuring traffic scenarios, comparing scheduling algorithms, dynamically allocating network resources, and visualizing key performance metrics including throughput, latency, packet loss, and resource utilization.',
      techStack: ['MATLAB', '5G Networking', 'Simulation', 'GUI'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Jul 2026',
      color: 'energy-gold'
    },
    {
      title: 'VLAN-Based Campus Network Design',
      category: ['cyber'],
      description: 'Layer 3 VLAN-segmented network architecture for 700+ devices.',
      longDescription: 'Architected and simulated a VLAN-segmented Layer 3 network for a university campus spanning 6 departments and 700+ devices, implementing subnetting, inter-VLAN routing, trunking, and QoS to optimize security and traffic flow—validated through connectivity and routing tests, with headroom for 30% device growth.',
      techStack: ['Cisco Packet Tracer', 'VLAN', 'QoS', 'Layer 3 Switching'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Feb 2025',
      color: 'energy-teal'
    },
    {
      title: 'Lab Rescheduling Management System',
      category: ['web'],
      description: 'Web-based lab rescheduling system for the Faculty of Engineering.',
      longDescription: 'Developed a web-based lab rescheduling system for the Faculty of Engineering, University of Jaffna with request and approval workflows, automated email notifications, real-time tracking, attendance logging, and role-based dashboards using React.js, Next.js, PHP, MySQL, Tailwind CSS, and EmailJS.',
      techStack: ['React.js', 'Next.js', 'PHP', 'MySQL', 'Tailwind CSS', 'EmailJS'],
      githubUrl: 'https://github.com/avidzcheetah',
      liveUrl: '',
      status: 'Jun 2025',
      color: 'energy-gold'
    }
  ]);

  useEffect(() => {
    async function loadData() {
      const data = await getProjectsData();
      if (data && data.projects_json.length > 0) {
        setProjectsList(data.projects_json);
      }
    }
    loadData();
  }, []);

  const filters: { id: ProjectType; label: string }[] = [
    { id: 'all', label: 'All Operations' },
    { id: 'cyber', label: 'Cyber Sec' },
    { id: 'ai', label: 'AI Models' },
    { id: 'web', label: 'Web Systems' },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projectsList 
    : projectsList.filter(p => {
        const cats = Array.isArray(p.category) ? p.category : [p.category as unknown as ProjectType].filter(Boolean);
        return cats.includes(activeFilter);
      });

  return (
    <section id="projects" className="py-24 relative z-10" ref={containerRef}>
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-space-700 pb-6"
        >
          <div className="flex items-center gap-4">
            <FolderGit2 className="w-10 h-10 text-energy-blue" />
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-light text-slate-200 tracking-wider">
                ACTIVE <span className="font-bold text-energy-blue text-glow">MISSIONS</span>
              </h2>
            </div>
          </div>
          
          {/* Tactical Filter Hub */}
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`text-xs font-display tracking-widest uppercase px-4 py-2 border transition-all duration-300 ${
                  activeFilter === filter.id 
                    ? 'border-energy-blue bg-energy-blue/10 text-energy-blue shadow-[0_0_10px_rgba(102,252,241,0.3)]' 
                    : 'border-space-700 text-slate-400 hover:border-slate-500 hover:text-slate-200 bg-space-900/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className={`glass-panel border-t-2 border-${project.color} group cursor-pointer flex flex-col h-full hover:border-${project.color}/80 transition-all hover:shadow-[0_0_30px_rgba(0,0,0,0.5)]`}
              >
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Terminal className={`w-8 h-8 text-${project.color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                    <Badge variant="outline" className="font-display tracking-wider text-[10px] uppercase border-space-700 bg-space-800 text-slate-300 text-center leading-tight">
                      {project.status.split(' - ').map((part, idx) => (
                        <React.Fragment key={idx}>
                          {part}
                          {idx === 0 && project.status.includes(' - ') && <br />}
                        </React.Fragment>
                      ))}
                    </Badge>
                  </div>
                  
                  <h3 className="text-xl font-bold text-slate-200 mb-2 font-display tracking-wide group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-slate-400 font-sans leading-relaxed mb-6 flex-grow">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-space-700/50">
                    {project.techStack.slice(0, 3).map((tech, idx) => (
                      <span key={idx} className="text-xs font-display tracking-wider text-slate-500 bg-space-800 px-2 py-1 rounded border border-space-700 flex-shrink-0">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-xs font-display tracking-wider text-slate-500 px-1 py-1">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Card Quick Action Links */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex items-center gap-2 mt-4 pt-3 border-t border-space-700/40">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-1.5 text-xs font-display tracking-wider uppercase px-3 py-1.5 rounded bg-${project.color}/10 text-${project.color} border border-${project.color}/30 hover:bg-${project.color}/20 transition-colors`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 text-xs font-display tracking-wider uppercase px-3 py-1.5 rounded bg-space-800 text-slate-300 border border-space-700 hover:border-slate-500 hover:text-white transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          GitHub
                        </a>
                      )}
                    </div>
                  )}
                </div>
                
                {/* Decorative bottom bar */}
                <div className={`h-1 w-full bg-gradient-to-r from-${project.color}/20 via-${project.color}/80 to-${project.color}/20 opacity-0 group-hover:opacity-100 transition-opacity`} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Modal/Expanded View for Selected Project */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-space-900/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.95 }}
                onClick={(e) => e.stopPropagation()}
                className={`w-full max-w-3xl glass-panel border border-${selectedProject.color}/50 rounded-lg overflow-hidden flex flex-col max-h-[90vh]`}
              >
                {/* Modal Header */}
                <div className={`p-6 border-b border-space-700 flex justify-between items-start bg-gradient-to-r from-space-800 to-space-900 relative overflow-hidden`}>
                  <div className={`absolute top-0 left-0 w-full h-1 bg-${selectedProject.color}`} />
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <Terminal className={`w-5 h-5 text-${selectedProject.color}`} />
                      <span className="text-xs font-display tracking-widest text-slate-400 uppercase">Mission Dossier</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold font-display text-white">{selectedProject.title}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="text-slate-400 hover:text-white bg-space-800 p-2 rounded-full border border-space-700 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-6 overflow-y-auto custom-scrollbar">
                  <div className="mb-8">
                    <h4 className={`text-sm font-display tracking-widest text-${selectedProject.color} uppercase mb-3 border-b border-space-700 pb-2`}>Overview</h4>
                    <p className="text-slate-300 font-sans leading-relaxed">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-sm font-display tracking-widest text-slate-400 uppercase mb-3 border-b border-space-700 pb-2">Tech Architecture</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech, idx) => (
                        <span key={idx} className={`text-sm font-display tracking-wider text-${selectedProject.color} bg-${selectedProject.color}/10 px-3 py-1.5 rounded border border-${selectedProject.color}/20`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Footer (Links) */}
                <div className="p-6 border-t border-space-700 bg-space-800/50 flex flex-wrap gap-4 mt-auto">
                  {selectedProject.githubUrl && (
                    <Button 
                      onClick={() => window.open(selectedProject.githubUrl, '_blank')}
                      className="bg-space-700 hover:bg-space-600 text-white border border-space-600 font-display tracking-widest uppercase transition-all"
                    >
                      <Github className="w-4 h-4 mr-2" /> View Source
                    </Button>
                  )}
                  {selectedProject.liveUrl && (
                    <Button 
                      onClick={() => window.open(selectedProject.liveUrl, '_blank')}
                      className={`bg-${selectedProject.color} text-space-900 hover:bg-${selectedProject.color}/80 font-display tracking-widest uppercase transition-all shadow-[0_0_15px_rgba(var(--${selectedProject.color}),0.4)]`}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" /> Launch System <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                  {!selectedProject.githubUrl && !selectedProject.liveUrl && (
                    <span className="text-sm font-display tracking-widest text-slate-500 uppercase flex items-center">
                      Classified / Internal Infrastructure
                    </span>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
