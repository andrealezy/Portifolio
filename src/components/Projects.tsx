import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';



const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 40
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};


interface ProjectCardProps {
  title: string;
  description: string;
  path: string;
  status: 'active' | 'development' | 'testing';
  statusLabels: any;
  link: string;
  btnLabel: string;
  color: 'cyan' | 'purple' | 'emerald';
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  path,
  status,
  statusLabels,
  link,
  btnLabel,
  color
}) => {
  const gradientClasses = {
    cyan: 'from-cyan-900/40 via-cyan-800/20 to-transparent border-cyan-500/30 hover:border-cyan-400',
    purple: 'from-purple-900/40 via-purple-800/20 to-transparent border-purple-500/30 hover:border-purple-400',
    emerald: 'from-emerald-900/40 via-emerald-800/20 to-transparent border-emerald-500/30 hover:border-emerald-400'
  };

  const buttonClasses = {
    cyan: 'bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/40',
    purple: 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/40',
    emerald: 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/40'
  };

  const statusColorClasses = {
    active: 'bg-green-500/20 text-green-400 border-green-500/30',
    development: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    testing: 'bg-blue-500/20 text-blue-400 border-blue-500/30'
  };

  return (
    <motion.div
      variants={cardVariants}
      className={`relative group p-8 rounded-2xl border bg-gradient-to-br ${gradientClasses[color]} transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
    >
      <div className="flex justify-between items-start mb-6">
        <h4 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          {title}
        </h4>

        <span
          className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full border ${statusColorClasses[status]}`}
        >
          {statusLabels[status]}
        </span>
      </div>

      <p className="text-gray-400 text-sm mb-8 leading-relaxed h-12 overflow-hidden line-clamp-2">
        {description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-gray-500">
          {path}
        </span>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${buttonClasses[color]}`}
        >
          {btnLabel}
          <ArrowRight size={16} />
        </a>
      </div>
    </motion.div>
  );
};

interface ProjectsProps {
  t: any;
}

export const Projects: React.FC<ProjectsProps> = ({ t }) => {
  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden backdrop-blur-[8px]"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16">
          <h3 className="font-tech text-3xl md:text-5xl font-black mb-4 tracking-tighter text-yellow-400">
            {t.title}
          </h3>
          <div className="w-24 h-1 bg-yellow-400/50 mx-auto rounded-full" />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {t.items.map((project: any, index: number) => (
            <ProjectCard
              key={index}
              {...project}
              statusLabels={t.status}
              btnLabel={t.btnAccess}
            />
          ))}
        </motion.div>
      </div>

      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};
