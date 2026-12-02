import React from 'react';
import PropTypes from 'prop-types';
import './css/InfoCard.css';

const InfoCard = ({ label, value }) => {
    return (
        <div className="info-card">
            <span className="info-card-label">{label}</span>
            <span className="info-card-value">{value}</span>
        </div>
    );
};

InfoCard.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired
};

export default InfoCard;
