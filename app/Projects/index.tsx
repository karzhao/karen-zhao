'use client'
import ProjectEntries, { PROJECTS } from "./ProjectEntries";
const Projects = () => {
    return (
        <div id="projects" className="max-[768px]:overflow-x-clip">
            <h1 className="font-bold text-gray-300 text-4xl flex justify-center my-10">
                Projects
            </h1>
            <div className="flex flex-col items-center max-[768px]:px-4">
                {PROJECTS.map((project) => (
                    <ProjectEntries key={project.title} {...project} />
                ))}
            </div>
            <div className="my-10">
            </div>
        </div>

    )
}

export default Projects;
