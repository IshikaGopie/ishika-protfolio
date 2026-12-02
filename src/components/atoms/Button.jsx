import React from 'react';
import PropTypes from 'prop-types';
import './css/Button.css';

const Button = ({ children, variant, href, onClick, icon }) => {
    const className = `btn btn-${variant}`;
    const content = (
        <>
            {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
            {children}
        </>
    );

    if (href) {
        return (
            <a className={className} href={href}>
                {content}
            </a>
        );
    }

    return (
        <button type="button" className={className} onClick={onClick}>
            {content}
        </button>
    );
};

Button.propTypes = {
    children: PropTypes.node.isRequired,
    variant: PropTypes.oneOf(['primary', 'secondary']),
    href: PropTypes.string,
    onClick: PropTypes.func,
    icon: PropTypes.node
};

Button.defaultProps = {
    variant: 'primary'
};

export default Button;