import React from 'react';
import PropTypes from 'prop-types';
import './css/IconBadge.css';

const IconBadge = ({ icon, color }) => {
    return (
        <span className="icon-badge" style={{ color }} aria-hidden="true">
            {icon}
        </span>
    );
};

IconBadge.propTypes = {
    icon: PropTypes.node.isRequired,
    color: PropTypes.string
};

IconBadge.defaultProps = {
    color: '#8b93ff'
};

export default IconBadge;