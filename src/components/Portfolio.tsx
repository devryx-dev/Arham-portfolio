
"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Portfolio() {
  const projects = [
    {
      id: "project-sf",
      title: "SkillForge – Collaboration & Mentorship Platform",
      desc: "SkillForge is a modern platform where users can upload files, seek mentorship, collaborate with team members, and work together on projects in a shared workspace environment.",
      link: "https://cute-semolina-feb553.netlify.app/",
      tags: ["SaaS", "Collaboration", "Mentorship"]
    },
    {
      id: "project-as",
      title: "AS – Expense Noting Website",
      desc: "A clean and intuitive website for noting and managing daily expenses, helping users track their spending habits effectively.",
      link: "https://jazzy-centaur-ad4214.netlify.app/",
      tags: ["Finance", "Management"]
    },
    {
      id: "project-ex",
      title: "EX – Exam Center Website",
      desc: "A comprehensive platform designed for exam centers to manage student records, schedules, and educational resources.",
      link: "https://3d-space-editor.netlify.app",
      tags: ["Education", "Dashboard"]
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="font-headline text-5xl md:text-6xl font-black mb-6 text-foreground">Featured Projects</h2>
          <p className="text-foreground/50 max-w-xl mx-auto text-lg">
            A selection of my latest work, combining complex functionality with high-end design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projects.map((project) => {
            const imgData = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <div 
                key={project.id} 
                className="group relative bg-card rounded-[2.5rem] overflow-hidden border border-border hover:border-primary/30 transition-all duration-500 hover:translate-y-[-12px] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] flex flex-col h-full"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                  {imgData && (
                    <Image 
                      src={imgData.imageUrl} 
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      data-ai-hint={imgData.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                <div className="p-8 space-y-4 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-wider text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="font-headline text-2xl font-black text-foreground">{project.title}</h3>
                  <p className="text-sm text-foreground/50 leading-relaxed flex-1">
                    {project.desc}
                  </p>
                  
                  <div className="pt-6">
                    <Button 
                      asChild
                      className="w-full px-8 h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-black text-base transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95"
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
