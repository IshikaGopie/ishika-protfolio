import React from 'react';
import PropTypes from 'prop-types';
import { FaEnvelope, FaPhone, FaUser } from 'react-icons/fa';
import IconBadge from '../atoms/IconBadge';
import me from '../assets/me.jpeg';
import './css/Personalnfo.css';

const PersonalInfo = ({
                          avatar = me,
                          name = 'Ishika Gopie',
                          summary = 'A passionate developer with a keen eye for design and problem-solving.',
                          email = 'ishikagopie123@gmail.com',
                          phone = '868-714-1623'
                      }) => {
    return (
        <div className="personal-info">
            <div className="personal-info-avatar">
                {avatar ? (
                    <img className="personal-info-avatar-image" src={avatar} alt={name} />
                ) : (
                    <FaUser size={40} aria-hidden="true" />
                )}
            </div>
            <div className="personal-info-content">
                <h3 className="personal-info-name">{name}</h3>
                <p className="personal-info-summary">{summary}</p>
            </div>
            <ul className="personal-info-contacts">
                <li className="personal-info-contact">
                    <IconBadge icon={<FaEnvelope />} color="#8b93ff" />
                    <a className="personal-info-link" href={`mailto:${email}`}>
                        {email}
                    </a>
                </li>
                <li className="personal-info-contact">
                    <IconBadge icon={<FaPhone />} color="#2dd4bf" />
                    <a className="personal-info-link" href={`tel:${phone.replace(/[^0-9+]/g, '')}`}>
                        {phone}
                    </a>
                </li>
            </ul>
        </div>
    );
};

PersonalInfo.propTypes = {
    avatar: PropTypes.string,
    name: PropTypes.string,
    summary: PropTypes.string,
    email: PropTypes.string,
    phone: PropTypes.string
};

export default PersonalInfo;