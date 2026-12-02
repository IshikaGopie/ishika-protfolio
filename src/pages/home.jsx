import React from 'react';
import HeroIntro from '../components/Organisms/HeroIntro';
import TechShowcase from '../components/molecules/TechShowCase';
import InfoCard from '../components/molecules/InfoCard';
import animation from '../components/assets/spaceman.svg';
import './css/home.css';
import resume from '../components/assets/resume.pdf';

const TECHNOLOGIES = [
    { name: 'HTML', color: '#f16529' },
    { name: 'CSS', color: '#3b82f6' },
    { name: 'React', color: '#61dafb' },
    { name: 'Node.js', color: '#8cc84b' },
    { name: 'JavaScript', color: '#f7df1e' }
];

const INFO_CARDS = [
    { label: 'Focus', value: 'Backend development' },
    { label: 'Studying', value: 'MSc Data Science' },
    { label: 'Stack', value: 'Go, Vue, React, Python' }
];

const BIO =
    'Software developer in the final year of an MSc in Data Science. I specialize in full-stack ' +
    'development with a strong passion for backend work, and I’m confident with Go, Vue, React, ' +
    'JavaScript and Python. I build robust, data-driven software that makes a difference.';

const Home = () => {
    return (
        <section className="home-section">
            <div className="home-inner">
                <div className="home-hero">
                    <div className="home-hero-showcase">
                        <TechShowcase
                            illustration={animation}
                            illustrationAlt="Developer workstation with three monitors"
                            technologies={TECHNOLOGIES}
                        />
                    </div>
                    <div className="home-hero-intro">
                        <HeroIntro
                            firstName="Ishika"
                            lastName="Gopie"
                            bio={BIO}
                            onPrint={() => window.open(resume, '_blank')}
                            contactHref="#contact"
                        />
                    </div>
                </div>
                <div className="home-info">
                    {INFO_CARDS.map((card) => (
                        <InfoCard key={card.label} label={card.label} value={card.value} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Home;