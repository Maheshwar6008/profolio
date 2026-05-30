"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Specialist — Infrastructure & Security",
      company: "HCLTech",
      location: "Lucknow, India",
      date: "Mar 2025 – Present",
      bullets: [
        "Lead Tier-2/Tier-3 escalation for complex Microsoft 365 security incidents, resolving 40+ critical tickets weekly.",
        "Architect and optimize Microsoft Purview DLP policies across Exchange, SharePoint, OneDrive, and Teams.",
        "Drive security posture management for 5,000+ devices using Microsoft Intune and Autopilot.",
        "Design and enforce Entra ID Conditional Access policies with MFA, device compliance, and PIM.",
        "Automate compliance and security reporting workflows using PowerShell and Microsoft Graph."
      ]
    },
    {
      role: "Analyst — Infrastructure & Security",
      company: "HCLTech",
      location: "Lucknow, India",
      date: "Oct 2021 – Feb 2025",
      bullets: [
        "Served as Tier-2 escalation point for M365 security incidents via Microsoft Defender.",
        "Implemented Purview DLP policies and managed security posture of 5,000+ Intune devices.",
        "Developed PowerShell scripts to automate weekly reporting, saving 5+ hours per week.",
        "Conducted eDiscovery searches, legal holds, and managed Exchange Online Protection.",
        "Handled Tier-2/Tier-3 escalations through structured troubleshooting and RCA."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              {/* Timeline dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-slate-950 bg-primary absolute left-0 md:left-1/2 -translate-x-1/2 shadow-sm z-10">
                <Briefcase className="w-4 h-4 text-white" />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white">{exp.role}</h3>
                  <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    <Calendar className="w-3 h-3" />
                    {exp.date}
                  </span>
                </div>
                <div className="text-primary font-medium text-sm mb-4">
                  {exp.company} &bull; {exp.location}
                </div>
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex items-start">
                      <span className="mr-2 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/50 flex-shrink-0"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
