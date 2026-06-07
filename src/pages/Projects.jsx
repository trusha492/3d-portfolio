import React from 'react'
import { projects } from '../constants';
import CTA from '../components/CTA';
const Projects = () => {
  return (
    <section className='max-container'>
      <h1 className='head-text'>
        My <span className="blue-gradient_text font-semibold drop-shadow">Projects</span>
      </h1>

      <div className='mt-5 flex flex-col gap-3 text-slate-500'>
        <p>
          I've embarked on numerous projects throughout the years,
          but these are the ones I had closest to my heart. 
          Many of them are open-source, so if you come across something that piques your interest, 
          feel free to explore the codebase & contribute your ideas for further enhancements.
          Your collaboration is highly valued!
        </p>
      </div>

      <div className='flex flex-wrap my-20 gap-16'>
        {projects.map((project) => (
          <div className='lg:w-[400px] w-full flex flex-col' key={project.name}>
            
            {/* Native 3D Block Container */}
            <div className='block-container w-12 h-12'>
              {/* FIXED: Changed btn-black to btn-back */}
              <div className={`btn-back rounded-xl ${project.theme}`} />
              
              {/* FIXED: Changed btn-font to btn-front and added white backdrop matching your css blur */}
              <div className='btn-front rounded-xl flex justify-center items-center bg-white shadow-md'>
                <img
                  src={project.iconUrl}
                  alt={`${project.name} Icon`}
                  className='w-1/2 h-1/2 object-contain' 
                />
              </div>
            </div>

            {/* Project Content */}
            <div className='mt-5 flex flex-col flex-1'>
              <h4 className='text-2xl font-poppins font-semibold text-slate-800'>
                {project.name}
              </h4>
              <p className='mt-2 text-slate-500 line-clamp-3 leading-relaxed'>
                {project.description}
              </p>
              
              {/* Project Link */}
              <div className='mt-5 flex items-center gap-2 font-poppins'>
                <a
                  href={project.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='font-semibold text-blue-600 hover:underline'
                >
                  Live Link
                </a>
                <span className='text-blue-600 text-sm'>→</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="border-slate-200"/>

      <CTA />
    </section>
  )
}

export default Projects
