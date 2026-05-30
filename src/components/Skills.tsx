"use client";

import { motion } from "framer-motion";
import { Award, Code, Database, Shield, Server, Bot } from "lucide-react";

export default function Skills() {
  const certifications = [
    "SC-200 (Security Ops)", "SC-300 (Identity)", "SC-401 (Info Protection)",
    "AZ-500 (Azure Security)", "AZ-104 (Azure Admin)", "AZ-700 (Azure Network)",
    "AZ-204 (Azure Dev)", "AI-102 (Azure AI)", "MS-102 (M365 Expert)",
    "MS-700 (Teams)", "PL-300 (Power BI)"
  ];

  const skillCategories = [
    {
      name: "Identity & Access",
      icon: Shield,
      skills: ["Entra ID", "Conditional Access", "PIM", "MFA", "SSPR", "RBAC"]
    },
    {
      name: "Data Security",
      icon: Database,
      skills: ["Purview DLP", "Sensitivity Labels", "eDiscovery", "Information Barriers"]
    },
    {
      name: "Endpoint & SOC",
      icon: Server,
      skills: ["Intune", "Defender", "Sentinel", "KQL", "Incident Response"]
    },
    {
      name: "AI & Automation",
      icon: Bot,
      skills: ["Python", "PowerShell", "MS Graph API", "LangChain", "Prompt Engineering"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-slate-50/50 dark:bg-slate-900/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8"></div>
          
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Holding 32+ credentials including 25+ Microsoft certifications, and deep expertise across cloud infrastructure, security, and AI.
          </p>
        </motion.div>

        {/* Marquee */}
        <div className="relative flex overflow-x-hidden mb-20 bg-white dark:bg-slate-950 py-4 border-y border-slate-200 dark:border-slate-800">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-8 px-4">
            {certifications.map((cert, index) => (
              <span key={index} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <Award className="h-4 w-4 text-primary" />
                {cert}
              </span>
            ))}
          </div>
          <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-8 px-4 py-4">
            {certifications.map((cert, index) => (
              <span key={`dup-${index}`} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                <Award className="h-4 w-4 text-primary" />
                {cert}
              </span>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <cat.icon className="h-5 w-5" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white">{cat.name}</h3>
              </div>
              <ul className="space-y-2">
                {cat.skills.map((skill, i) => (
                  <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                    <Code className="h-3 w-3 text-slate-400" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
