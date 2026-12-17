import React, { useState, useMemo, useEffect } from 'react';
import { X, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ProjectsProps {
  projects: Project[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const { ref, isVisible } = useScrollAnimation();

  // Build unique category tabs automatically from your project data
  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ['All', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // Close modal with Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  // Helper to check if URL is a direct video file
  const isVideoUrl = (url?: string) => {
    if (!url) return false;
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  };

  // Helper to convert standard YouTube link to embed link
  const getEmbedUrl = (url?: string) => {
    if (!url) return '';
    if (url.includes('youtube.com/watch?v=')) {
      return url.replace('watch?v=', 'embed/');
    }
    if (url.includes('youtu.be/')) {
      return url.replace('youtu.be/', 'youtube.com/embed/');
    }
    return url;
  };

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="py-20 lg:py-28 bg-slate-950 text-slate-100 relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div ref={ref}>
          {/* Section Header (Matches Certificates) */}
          <div
            className={`text-center mb-10 transition-all duration-700 ease-out motion-reduce:transition-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-sm font-semibold text-cyan-400 tracking-wider uppercase">
              Portfolio
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Projects
            </h2>
            <div
              className={`mt-4 w-20 h-1 bg-cyan-400 mx-auto rounded-full origin-center transition-transform duration-700 delay-200 ease-out motion-reduce:transition-none ${
                isVisible ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
          </div>

          {/* Category Filter Pills (Matches Certificates) */}
          <div
            className={`flex flex-wrap items-center justify-center gap-3 mb-12 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950 font-semibold shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                      : 'bg-slate-900/90 text-slate-300 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 hover:bg-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => {
              const projectImg =
                Array.isArray(project.images) && project.images.length > 0
                  ? project.images[0]
                  : '';
              const toolsList = project.tools || [];

              return (
                <div
                  key={`${activeCategory}-${project.id}`}
                  className="animate-fade-up bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.2)] transition-all duration-300 hover:-translate-y-1.5 shadow-xl flex flex-col"
                  style={{ animationDelay: `${idx * 70}ms` }}
                >
                  <div className="relative h-48 overflow-hidden bg-slate-950">
                    {projectImg ? (
                      <img
                        src={projectImg}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600 bg-slate-900">
                        No Image Available
                      </div>
                    )}
                    <span className="absolute top-3 right-3 bg-cyan-400/95 text-slate-950 font-semibold text-xs px-3 py-1 rounded-full backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                        {project.shortDescription}
                      </p>
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {toolsList.slice(0, 3).map((tech: string, i: number) => (
                          <span
                            key={i}
                            className="text-xs bg-slate-800 text-cyan-300 px-2.5 py-1 rounded-md border border-slate-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        onClick={() => setSelectedProject(project)}
                        className="btn-shine w-full py-2.5 px-4 bg-slate-800 hover:bg-cyan-400 text-slate-200 hover:text-slate-950 font-semibold text-sm rounded-xl transition-colors duration-200 flex items-center justify-center gap-2"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal with Video Support */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-slate-100 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-slate-900/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full transition-colors border border-slate-600"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Media Header (Supports MP4, YouTube, or Images) */}
            <div className="relative h-64 sm:h-72 bg-slate-950 overflow-hidden">
              {selectedProject.videoUrl ? (
                isVideoUrl(selectedProject.videoUrl) ? (
                  <video
                    src={selectedProject.videoUrl}
                    controls
                    autoPlay
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <iframe
                    src={getEmbedUrl(selectedProject.videoUrl)}
                    title={selectedProject.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )
              ) : selectedProject.images && selectedProject.images[0] ? (
                <img
                  src={selectedProject.images[0]}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedProject.title}
                </h3>
                {selectedProject.role && (
                  <p className="text-cyan-300 font-medium text-sm mt-1">
                    Role: {selectedProject.role}
                  </p>
                )}
              </div>

              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800">
                <p className="text-slate-200 text-base leading-relaxed">
                  {selectedProject.detailedDescription}
                </p>
              </div>

              {selectedProject.tools && selectedProject.tools.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold uppercase text-slate-300 tracking-wider mb-3">
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tools.map((tech: string, idx: number) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-slate-800 text-cyan-300 font-medium text-xs rounded-lg border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};