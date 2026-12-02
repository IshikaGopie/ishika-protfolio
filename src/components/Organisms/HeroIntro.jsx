import React from 'react';
import PropTypes from 'prop-types';
import Button from '../atoms/Button';
import './css/HeroIntro.css';

const HeroIntro = ({ greeting, firstName, lastName, bio, onPrint, contactHref }) => {
    return (
        <div className="hero-intro">
            <p className="hero-intro-greeting">{greeting}</p>
            <h1 className="hero-intro-name">
                {firstName} <span className="hero-intro-name-accent">{lastName}</span>
            </h1>
            <p className="hero-intro-bio">{bio}</p>
            <div className="hero-intro-actions">
                <Button variant="primary" onClick={onPrint}>
                    Print resume
                </Button>
                <Button variant="secondary" href={contactHref}>
                    Contact me
                </Button>
            </div>
        </div>
    );
};

HeroIntro.propTypes = {
    greeting: PropTypes.string,
    firstName: PropTypes.string.isRequired,
    lastName: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    onPrint: PropTypes.func,
    contactHref: PropTypes.string
};

HeroIntro.defaultProps = {
    greeting: 'Hi there, I’m',
    contactHref: '#contact'
};

export default HeroIntro;