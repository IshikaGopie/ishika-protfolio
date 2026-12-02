import React from 'react';
import TimelineColumn from '../components/Organisms/TimelineColumn';
import uwi from '../components/assets/UWI.png';
import wepala from '../components/assets/wepala.png';
import miink from '../components/assets/miink.png';
import './css/EducationExperience.css';

const UWI_NAME = 'The University of the West Indies - St. Augustine';

const EDUCATION = [
    {
        title: UWI_NAME,
        subtitle: 'MSc. Data Science',
        status: 'Part-time',
        years: '2023 - Present',
        logo: uwi,
        logoAlt: 'UWI logo',
        url: 'https://sta.uwi.edu/fst/dcit/programmes/pg-DataScience'
    },
    {
        title: UWI_NAME,
        subtitle: 'BSc. Computer Science (special)',
        status: 'Full-time',
        years: '2019 - 2022',
        logo: uwi,
        logoAlt: 'UWI logo',
        url: 'https://sta.uwi.edu/fst/dcit/programmes/ug-css-2023'
    },
    {
        title: UWI_NAME,
        subtitle: 'N1 Pre-Science',
        status: 'Full-time',
        years: '2018 - 2019',
        logo: uwi,
        logoAlt: 'UWI logo',
        url: 'https://sta.uwi.edu/fst/pre-science-n1-programme'
    }
];

const EXPERIENCE = [
    {
        title: 'Mi-ink Limited',
        subtitle: 'Full-stack Developer',
        status: 'Full-time',
        years: 'September 2025 - March 2026',
        logo: miink,
        logoAlt: 'Mi-ink logo',
        url: 'https://mi-ink.com/services/'
    },
    {
        title: 'Wepala Limited',
        subtitle: 'Full-stack Developer',
        status: 'Full-time',
        years: 'May 2023 - August 2025',
        logo: wepala,
        logoAlt: 'Wepala logo',
        url: 'https://wepala.com/'
    }
];

const EducationExperience = () => {
    return (
        <section className="edu-exp-section">
            <div className="edu-exp-inner">
                <header className="edu-exp-header">
                    <h2 className="edu-exp-heading">
                        Education &amp; <span className="edu-exp-heading-accent">Experience</span>
                    </h2>
                    <p className="edu-exp-subheading">
                        Where I studied and where I have worked.
                    </p>
                </header>
                <div className="edu-exp-grid">
                    <TimelineColumn title="Education" items={EDUCATION} />
                    <TimelineColumn title="Experience" items={EXPERIENCE} />
                </div>
            </div>
        </section>
    );
};

export default EducationExperience;