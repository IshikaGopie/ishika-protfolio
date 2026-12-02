import React from 'react';
import PropTypes from 'prop-types';
import SkillChip from '../atoms/SkillChip';
import './css/TechShowcase.css.css';

const TechShowcase = ({ illustration, illustrationAlt, technologies }) => {
    return (
        <div className="tech-showcase">
            {illustration && (
                <img
                    className="tech-showcase-image"
                    src={illustration}
                    alt={illustrationAlt}
                />
            )}
            <div className="tech-showcase-chips">
                {technologies.map((tech) => (
                    <SkillChip key={tech.name} name={tech.name} color={tech.color} />
                ))}
            </div>
        </div>
    );
};

TechShowcase.propTypes = {
    illustration: PropTypes.string,
    illustrationAlt: PropTypes.string,
    technologies: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            color: PropTypes.string
        })
    ).isRequired
};

TechShowcase.defaultProps = {
    illustrationAlt: ''
};

export default TechShowcase;