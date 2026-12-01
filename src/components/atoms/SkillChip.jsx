import React from 'react';
import PropTypes from 'prop-types';
import './css/SkillChip.css';

const SkillChip = ({ name, color }) => {
    return (
        <span className="skill-chip">
      <i className="skill-chip-dot" style={{ background: color }} aria-hidden="true" />
            {name}
    </span>
    );
};

SkillChip.propTypes = {
    name: PropTypes.string.isRequired,
    color: PropTypes.string
};

SkillChip.defaultProps = {
    color: '#7c9cff'
};

export default SkillChip;