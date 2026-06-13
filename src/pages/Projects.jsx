import React from "react";
import { projects } from "../constants";
import CTA from "../components/CTA";

const Projects = () => {
  return (
    <section className="max-container">
      <h1 className="head-text">
        My{" "}
        <span className="blue-gradient_text font-semibold drop-shadow">
          Projects
        </span>
      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500">
        <p>
          I've embarked on numerous projects throughout the years, but these are
          the ones I hold closest to my heart. Many of them are open-source, so
          if you come across something that piques your interest, feel free to
          explore the codebase and contribute your ideas for further
          enhancements. Your collaboration is highly valued!
        </p>
      </div>

      <div className="flex flex-wrap my-20 gap-16">
        {projects.map((project) => (
          <div
            className="lg:w-[400px] w-full flex flex-col"
            key={project.name}
          >
            {/* Native 3D Block Container */}
            <div className="block-container w-12 h-12">
              <div className={`btn-back rounded-xl ${project.theme}`} />

              <div className="btn-front rounded-xl flex justify-center items-center bg-white shadow-md">
                <img
                  src={project.iconUrl}
                  alt={`${project.name} Icon`}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>

            {/* Project Content */}
            <div className="mt-5 flex flex-col flex-1">
              <h4 className="text-2xl font-poppins font-semibold text-slate-800">
                {project.name}
              </h4>

              <p className="mt-2 text-slate-500 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              {project.techStack && (
                <p className="mt-3 text-sm text-slate-500">
                  <span className="font-semibold text-slate-700">Tech:</span>{" "}
                  {project.techStack.join(" · ")}
                </p>
              )}

              {/* Project Links */}
              <div className="mt-5 flex items-center gap-4 font-poppins text-sm">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-blue-600 hover:underline"
                >
                  View Live →
                </a>

                {project.sourceCode && (
                  <a
                    href={project.sourceCode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-600 hover:underline"
                  >
                    Code →
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-slate-200" />

      <CTA />
    </section>
  );
};

export default Projects;