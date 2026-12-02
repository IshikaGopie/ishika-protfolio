import React from 'react';
import PropTypes from 'prop-types';
import TimelineCard from '../molecules/TimelineCard';
import './css/TimelineColumn.css';

const TimelineColumn = ({ title, items }) => {
    return (
        <div className="timeline-column">
            <div className="timeline-column-header">
                <h3 className="timeline-column-title">{title}</h3>
                <span className="timeline-column-count">
                    {String(items.length).padStart(2, '0')}
                </span>
            </div>
            <div className="timeline-column-list">
                {items.map((item) => (
                    <TimelineCard
                        key={`${item.title}-${item.subtitle}`}
                        title={item.title}
                        subtitle={item.subtitle}
                        years={item.years}
                        status={item.status}
                        logo={item.logo}
                        logoAlt={item.logoAlt}
                        url={item.url}
                    />
                ))}
            </div>
        </div>
    );
};

TimelineColumn.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.arrayOf(
        PropTypes.shape({
            title: PropTypes.string.isRequired,
            subtitle: PropTypes.string.isRequired,
            years: PropTypes.string.isRequired,
            status: PropTypes.string.isRequired,
            logo: PropTypes.string.isRequired,
            logoAlt: PropTypes.string,
            url: PropTypes.string
        })
    ).isRequired
};

export default TimelineColumn;