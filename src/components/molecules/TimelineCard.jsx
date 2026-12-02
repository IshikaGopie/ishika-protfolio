import React from 'react';
import PropTypes from 'prop-types';
import SkillChip from '../atoms/SkillChip';
import './css/TimelineCard.css';

const STATUS_COLORS = {
    'Full-time': '#8b93ff',
    'Part-time': '#f472b6'
};

const TimelineCard = ({ title, subtitle, years, status, logo, logoAlt, url }) => {
    return (
        <a
            className="timeline-card"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="timeline-card-logo">
                <img src={logo} alt={logoAlt} />
            </div>
            <div className="timeline-card-body">
                <h4 className="timeline-card-title">{title}</h4>
                <p className="timeline-card-subtitle">{subtitle}</p>
                <div className="timeline-card-meta">
                    <span className="timeline-card-years">{years}</span>
                    <SkillChip name={status} color={STATUS_COLORS[status]} />
                </div>
            </div>
        </a>
    );
};

TimelineCard.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    years: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    logo: PropTypes.string.isRequired,
    logoAlt: PropTypes.string,
    url: PropTypes.string
};

TimelineCard.defaultProps = {
    logoAlt: '',
    url: '#'
};

export default TimelineCard;