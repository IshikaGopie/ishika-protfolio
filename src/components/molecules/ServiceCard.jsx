import React from 'react';
import PropTypes from 'prop-types';
import IconBadge from '../atoms/IconBadge';
import SkillChip from '../atoms/SkillChip';
import './css/ServiceCard.css';

const ServiceCard = ({ title, summary, icon, color, bullets, tags }) => {
    return (
        <div className="service-card">
            <div className="service-card-header">
                <IconBadge icon={icon} color={color} />
                <h3 className="service-card-title">{title}</h3>
            </div>
            <p className="service-card-summary">{summary}</p>
            <ul className="service-card-bullets">
                {bullets.map((bullet) => (
                    <li key={bullet} className="service-card-bullet">
                        <i
                            className="service-card-bullet-dot"
                            style={{ background: color }}
                            aria-hidden="true"
                        />
                        {bullet}
                    </li>
                ))}
            </ul>
            <div className="service-card-chips">
                {tags.map((tag) => (
                    <SkillChip key={tag} name={tag} color={color} />
                ))}
            </div>
        </div>
    );
};

ServiceCard.propTypes = {
    title: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    icon: PropTypes.node.isRequired,
    color: PropTypes.string,
    bullets: PropTypes.arrayOf(PropTypes.string).isRequired,
    tags: PropTypes.arrayOf(PropTypes.string).isRequired
};

ServiceCard.defaultProps = {
    color: '#8b93ff'
};

export default ServiceCard;