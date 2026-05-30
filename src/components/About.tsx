"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cloud, BrainCircuit, Users } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Years Experience", value: "4+", icon: ShieldCheck },
    { label: "MS Certifications", value: "25+", icon: Cloud },
    { label: "Critical Incidents/Wk", value: "40+", icon: BrainCircuit },
    { label: "Endpoints Managed", value: "5,000+", icon: Users },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-slate-800 dark:text-slate-200">
              Architecting Secure Cloud Environments
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              I am a Cloud Security Engineer with over 4 years of enterprise security operations experience at HCLTech. I specialize in managing and securing 5,000+ endpoints across a global Microsoft 365 environment, ensuring zero-trust identity postures and robust data protection.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              My expertise spans Microsoft Purview, the Defender suite, Entra ID, and Sentinel-based threat detection. I have a proven track record of architecting organization-wide DLP frameworks and automating complex security workflows to save time and reduce human error.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Currently pursuing an MCA with an AI/ML Specialization, I am passionate about integrating intelligent, automated threat detection into enterprise security operations.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-center shadow-sm"
              >
                <stat.icon className="h-8 w-8 mx-auto text-primary mb-3" />
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
