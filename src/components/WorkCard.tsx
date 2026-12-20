"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectVisual from "@/components/ProjectVisual";
import { Project } from "@/data/projects";

interface WorkCardProps {
  project: Project;
  featuredSpan?: boolean;
}

export default function WorkCard({ project, featuredSpan = false }: WorkCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={`group relative block rounded-2xl overflow-hidden border border-line bg-elevated hover:border-signal/50 transition-all duration-300 ${
        featuredSpan ? "sm:col-span-2" : ""
      }`}
    >
      <div
        className={`relative w-full overflow-hidden ${
          featuredSpan ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[16/10]"
        }`}
      >
        <ProjectVisual project={project} compact={!featuredSpan} />

        {/* Dark bottom readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/55 to-void/10" />

        {/* Top-left frosted type pill */}
        <div className="absolute top-4 left-4 sm:top-5 sm:left-5 flex items-center gap-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-void/75 backdrop-blur-md border border-line-strong font-mono text-[10px] tracking-[0.18em] text-paper uppercase">
            {project.typeLabel}
          </span>
        </div>

        {/* Bottom metadata + circular arrow */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-muted uppercase mb-1.5">
              {project.number} · {project.category} · {project.year}
            </p>
            <h2
              className={`font-medium tracking-[-0.025em] text-paper leading-[1.08] mb-1.5 ${
                featuredSpan ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm text-paper/75 font-light line-clamp-2 leading-relaxed">
              {project.summary}
            </p>
          </div>

          <span className="w-10 h-10 rounded-full border border-line-strong bg-void/80 backdrop-blur-sm flex items-center justify-center text-paper group-hover:bg-signal group-hover:border-signal group-hover:text-void transition-all duration-300 shrink-0">
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
