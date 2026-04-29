import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import PageHeader from '../components/PageHeader';
import { fetchProjects } from '../services/projectService';

function ProjectIdeasPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects().then(setProjects);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Action"
        title="Project ideas"
        description="Choose a hands-on project to apply what you’ve learned and create real-world sustainability impact."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectIdeasPage;

