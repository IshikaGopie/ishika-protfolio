import React from 'react';
import PropTypes from 'prop-types';
import SkillChip from '../atoms/SkillChip';
import './css/SkillCard.css';

const SkillCard = ({ title, skills, span }) => {
    return (
        <div className={`skill-card skill-card-span-${span}`}>
            <div className="skill-card-header">
                <h3 className="skill-card-title">{title}</h3>
                <span className="skill-card-count">
          {String(skills.length).padStart(2, '0')}
        </span>
            </div>
            <div className="skill-card-chips">
                {skills.map((skill) => (
                    <SkillChip key={skill.name} name={skill.name} color={skill.color} />
                ))}
            </div>
        </div>
    );
};

SkillCard.propTypes = {
    title: PropTypes.string.isRequired,
    skills: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            color: PropTypes.string
        })
    ).isRequired,
    span: PropTypes.oneOf([5, 7])
};

SkillCard.defaultProps = {
    span: 6
};

export default SkillCard;