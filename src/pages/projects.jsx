import React from 'react';
import ProjectSection from '../components/Organisms/ProjectSection';
import timeManagementImage from '../components/assets/timeManagement2.png';
import hateCrimeImage from '../components/assets/hate crime.png';
import pokemonImage from '../components/assets/pokemon.png';
import portfolioImage from '../components/assets/portfolio.png';
import weos from '../components/assets/weos.png';
import weosMobile from '../components/assets/weos_mobile.png';
import scopecast from '../components/assets/scopecast.png';
import './css/Projects.css';

const PROJECTS = [
    {
        title: 'Portfolio Website',
        description: 'A personal portfolio showcasing projects, skills, and experiences.',
        imageUrl: portfolioImage,
        projectUrl: 'https://github.com/IshikaGopie/ishika-protfolio'
    },
    {
        title: 'WeOS',
        description: 'An open source framework for Go created by Wepala Limited.',
        imageUrl: weos,
        mobileImageUrl: weosMobile,
        projectUrl: 'https://github.com/wepala/weos/tree/v2'
    },
    {
        title: 'ScopeCast',
        description:
            'Data science research project on predicting software development effort from requirement complexity.',
        imageUrl: scopecast,
        projectUrl: null
    },
    {
        title: 'Time Management App',
        description: 'A productivity app designed to help users manage daily tasks with ease.',
        imageUrl: timeManagementImage,
        projectUrl: 'https://github.com/IshikaGopie/Time-Management-Application-'
    },
    {
        title: 'Hate Crime Prediction System',
        description:
            'A data-driven project analyzing hate crime incidents using predictive modeling and visualizations.',
        imageUrl: hateCrimeImage,
        projectUrl: 'https://comp-6940-project.vercel.app/'
    },
    {
        title: 'Pokémon Trading Cards Catalog',
        description:
            'A React application to browse, search, and filter Pokémon Trading Card Game cards using the Pokémon TCG API, with card details, images, and search.',
        imageUrl: pokemonImage,
        projectUrl: 'https://ishikagopie.github.io/comp-6300-a3/'
    }
];

const Projects = () => {
    return (
        <section className="projects-section">
            <div className="projects-inner">
                <header className="projects-header">
                    <h2 className="projects-heading">
                        My <span className="projects-heading-accent">Projects</span>
                    </h2>
                    <p className="projects-subheading">
                        Things I have built and contributed to
                    </p>
                </header>
                <ProjectSection projects={PROJECTS} />
            </div>
        </section>
    );
};

export default Projects;