import React from 'react';
import SkillCard from '../components/molecules/SkillCard';
import './css/Skills.css';

const SKILL_GROUPS = [
    {
        title: 'Frontend',
        span: 5,
        skills: [
            { name: 'HTML', color: '#f16529' },
            { name: 'CSS', color: '#3b82f6' },
            { name: 'React', color: '#61dafb' },
            { name: 'Vue', color: '#41b883' }
        ]
    },
    {
        title: 'Languages',
        span: 7,
        skills: [
            { name: 'Python', color: '#ffd43b' },
            { name: 'JavaScript', color: '#f7df1e' },
            { name: 'Java', color: '#ee6c4d' },
            { name: 'Go', color: '#5ad1e8' },
            { name: 'C#', color: '#9b6bdc' },
            { name: 'C++', color: '#5b9bf0' }
        ]
    },
    {
        title: 'Backend',
        span: 7,
        skills: [
            { name: 'Spring Boot', color: '#6db33f' },
            { name: 'FastAPI', color: '#2dd4bf' },
            { name: 'Flask', color: '#c4b5fd' },
            { name: 'Node.js', color: '#8cc84b' },
            { name: '.NET', color: '#a78bfa' }
        ]
    },
    {
        title: 'Data & Tools',
        span: 5,
        skills: [
            { name: 'SQL', color: '#38bdf8' },
            { name: 'GraphQL', color: '#f472b6' },
            { name: 'Git', color: '#f97316' },
            { name: 'Docker', color: '#2496ed' },
            { name: 'Linux', color: '#fcc624' }
        ]
    },
    {
        title: 'Architecture & Practices',
        span: 12,
        skills: [
            { name: 'System Design', color: '#f472b6' },
            { name: 'REST APIs', color: '#f97316' },
            { name: 'Microservices', color: '#3b82f6' },
            { name: 'CI/CD', color: '#38bdf8' },
            { name: 'Testing', color: '#a78bfa' },
            { name: 'Database Design', color: '#facc15' }
        ]
    }
];

const Skills = () => {
    return (
        <section className="skills-section">
            <div className="skills-inner">
                <header className="skills-header">
                    <h2 className="skills-heading">
                        Skills &amp; <span className="skills-heading-accent">Technologies</span>
                    </h2>
                    <p className="skills-subheading">
                        4+ years building full-stack applications, with a strong focus on backend development.
                    </p>
                </header>
                <div className="skills-grid">
                    {SKILL_GROUPS.map((group) => (
                        <SkillCard
                            key={group.title}
                            title={group.title}
                            skills={group.skills}
                            span={group.span}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;