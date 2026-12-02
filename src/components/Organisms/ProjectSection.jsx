import React from 'react';
import PropTypes from 'prop-types';
import ProjectCard from '../molecules/ProjectCard';
import './css/ProjectSection.css';

const ProjectSection = ({ projects }) => {
    return (
        <div className="project-section">
            {projects.map((project) => (
                <ProjectCard
                    key={project.title}
                    title={project.title}
                    description={project.description}
                    imageUrl={project.imageUrl}
                    mobileImageUrl={project.mobileImageUrl}
                    projectUrl={project.projectUrl}
                />
            ))}
        </div>
    );
};

ProjectSection.propTypes = {
    projects: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            description: PropTypes.string.isRequired,
            imageUrl: PropTypes.string.isRequired,
            mobileImageUrl: PropTypes.string,
            projectUrl: PropTypes.string
        })
    ).isRequired
};

export default ProjectSection;