"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { placeholderImages, type ImagePlaceholder } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, onClick }: { project: ImagePlaceholder; onClick: () => void }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (el) {
      gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
      
      const tl = gsap.timeline({ paused: true });
      tl.to(el, { y: -10, scale: 1.03, duration: 0.3, ease: 'power2.out' });
      
      el.addEventListener('mouseenter', () => tl.play());
      el.addEventListener('mouseleave', () => tl.reverse());

      return () => {
        el.removeEventListener('mouseenter', () => tl.play());
        el.removeEventListener('mouseleave', () => tl.reverse());
      }
    }
  }, []);

  return (
    <Card ref={cardRef} className="overflow-hidden cursor-pointer group" onClick={onClick}>
      <CardContent className="p-0">
        <div className="aspect-w-3 aspect-h-2">
          <Image
            src={project.imageUrl}
            alt={project.title}
            width={600}
            height={400}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={project.imageHint}
          />
        </div>
        <div className="p-4">
          <p className="font-headline text-lg font-semibold">{project.title}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<ImagePlaceholder | null>(null);

  const handleCardClick = (project: ImagePlaceholder) => {
    setSelectedProject(project);
  };

  const handleCloseDialog = () => {
    setSelectedProject(null);
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Portfolio</h2>
          <p className="max-w-2xl mx-auto mt-4 text-foreground/80">
            A glimpse into the worlds we've built.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {placeholderImages.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => handleCardClick(project)} />
          ))}
        </div>
      </div>
      <Dialog open={!!selectedProject} onOpenChange={(isOpen) => !isOpen && handleCloseDialog()}>
        <DialogContent className="sm:max-w-[600px]">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="font-headline text-2xl">{selectedProject.title}</DialogTitle>
                <DialogDescription>{selectedProject.description}</DialogDescription>
              </DialogHeader>
              <div className="mt-4 rounded-lg overflow-hidden">
                <Image
                  src={selectedProject.imageUrl}
                  alt={selectedProject.title}
                  width={600}
                  height={400}
                  className="w-full object-cover"
                  data-ai-hint={selectedProject.imageHint}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
