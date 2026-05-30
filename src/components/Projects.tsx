"use client";

import { motion } from "framer-motion";
import { Code2, ShieldAlert, Database, GraduationCap } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Defender Quarantine Automation",
      description: "End-to-end automation workflow for MS Defender quarantine release requests using PowerShell, MS Graph, and Power Automate.",
      tags: ["PowerShell", "MS Graph", "Power Automate"],
      icon: ShieldAlert,
      highlight: "Reduced manual effort by 90%",
    },
    {
      title: "Enterprise DLP Architecture",
      description: "Designed multi-layered DLP framework protecting financial data, PII, and IP across all M365 workloads and endpoints.",
      tags: ["Purview", "Exchange", "Endpoint DLP"],
      icon: Database,
      highlight: "Blocked 100% PII exfiltration",
    },
    {
      title: "SCCM to Intune Migration",
      description: "Led phased migration from SCCM to cloud-native Intune management with co-management bridge strategy for 5,000+ endpoints.",
      tags: ["Intune", "Autopilot", "SCCM"],
      icon: Code2,
      highlight: "Zero downtime migration",
    },
    {
      title: "Learning Hub Platforms",
      description: "Built 6 open-source technical training platforms with interactive modules for Microsoft 365 Security & CompTIA certifications.",
      tags: ["Next.js", "AI", "Education"],
      icon: GraduationCap,
      highlight: "Over 70+ hours of content",
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Key Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
              
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-primary">
                  <project.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-accent/10 text-accent">
                  {project.highlight}
                </span>
              </div>

              <h3 className="text-xl font-bold mb-3 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
