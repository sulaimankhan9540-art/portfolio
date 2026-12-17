import React from 'react';
import { Wrench, Code2, Briefcase } from 'lucide-react';
import { Skill } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface SkillsProps {
  skills: Skill[];
}

const getCategoryIcon = (category: string) => {
  const lower = category.toLowerCase();
  if (lower.includes('program') || lower.includes('code')) {
    return <Code2 className="w-5 h-5" />;
  }
  if (lower.includes('professional') || lower.includes('soft')) {
    return <Briefcase className="w-5 h-5" />;
  }
  return <Wrench className="w-5 h-5" />;
};

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const { ref, isVisible } = useScrollAnimation();
  if (skills.length === 0) return null;

  const grouped = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <section id="skills" className="py-20 lg:py-28 bg-slate-950 text-slate-100 relative overflow-hidden">

      {/* Animated Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky-500/5 rounded-full blur-[130px] pointer-events-none animate-pulse-glow"
        style={{ animationDelay: '2s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref}>

          {/* Section Header */}
          <div
            className={`text-center mb-16 transition-all duration-700 ease-out motion-reduce:transition-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-sm font-semibold text-cyan-400 tracking-wider uppercase">
              Expertise
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">
              Skills
            </h2>
            <div
              className={`mt-4 w-20 h-1 bg-gradient-to-r from-cyan-500 via-cyan-300 to-sky-400 mx-auto rounded-full origin-center transition-transform duration-700 delay-200 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </div>

          {/* Skill Category Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(grouped).map(([category, items], cardIdx) => (
              <div
                key={category}
                className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: isVisible ? `${cardIdx * 120}ms` : '0ms' }}
              >
                <div className="relative h-full overflow-hidden bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-cyan-500/50 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.22)] group flex flex-col justify-between">

                  {/* Top-Edge Cyan Accent Highlight on Hover */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl text-cyan-400 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:border-cyan-500/50 group-hover:bg-cyan-500/10 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.25)]">
                        {getCategoryIcon(category)}
                      </div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                        {category}
                      </h3>
                      <span className="ml-auto text-xs font-medium text-slate-500 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded-full transition-colors duration-300 group-hover:text-cyan-400 group-hover:border-cyan-500/30">
                        {items.length}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {items.map((skill, skillIdx) => (
                        <span
                          key={skill.id}
                          className={`inline-block transition-all duration-500 ease-out motion-reduce:transition-none ${
                            isVisible
                              ? 'opacity-100 translate-y-0 scale-100'
                              : 'opacity-0 translate-y-3 scale-95'
                          }`}
                          style={{
                            transitionDelay: isVisible
                              ? `${cardIdx * 120 + 180 + skillIdx * 40}ms`
                              : '0ms',
                          }}
                        >
                          <span className="inline-flex items-center px-3 py-1.5 bg-slate-950 text-slate-300 text-sm font-medium rounded-lg border border-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300 hover:bg-cyan-500/10 hover:shadow-[0_4px_12px_-2px_rgba(34,211,238,0.2)] cursor-default">
                            {skill.name}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};