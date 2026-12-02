import React from 'react';
import PropTypes from 'prop-types';
import './css/ProjectCard.css';

const ProjectCard = ({ title, description, imageUrl, mobileImageUrl, projectUrl }) => {
    const content = (
        <>
            <div className="project-card-media">
                <picture>
                    {mobileImageUrl && (
                        <source media="(max-width: 768px)" srcSet={mobileImageUrl} />
                    )}
                    <img className="project-card-image" src={imageUrl} alt={`${title} preview`} />
                </picture>
            </div>
            <div className="project-card-body">
                <h3 className="project-card-title">{title}</h3>
                <p className="project-card-description">{description}</p>
                <span
                    className={`project-card-link ${projectUrl ? '' : 'project-card-link-muted'}`}
                >
                    {projectUrl ? 'View project' : 'No public link'}
                </span>
            </div>
        </>
    );

    if (projectUrl) {
        return (
            <a
                className="project-card project-card-clickable"
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
            >
                {content}
            </a>
        );
    }

    return <div className="project-card">{content}</div>;
};

ProjectCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    imageUrl: PropTypes.string.isRequired,
    mobileImageUrl: PropTypes.string,
    projectUrl: PropTypes.string
};

ProjectCard.defaultProps = {
    mobileImageUrl: null,
    projectUrl: null
};

export default ProjectCard;