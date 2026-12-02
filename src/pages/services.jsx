import React from 'react';
import {
    CodeOutlined,
    MobileOutlined,
    CloudOutlined,
    ApiOutlined,
    ExperimentOutlined,
    RocketOutlined
} from '@ant-design/icons';
import ServiceCard from '../components/molecules/ServiceCard';
import './css/services.css';

const SERVICES = [
    {
        key: 'web-dev',
        title: 'Full-Stack Web Development',
        icon: <CodeOutlined />,
        color: '#61dafb',
        summary: 'Modern, performant web apps built with React using best practices.',
        bullets: [
            'Responsive UI with React',
            'Reusable component architecture',
            'REST/Graph integrations',
            'State management & routing'
        ],
        tags: ['React', 'SPA', 'Performance', 'Accessibility']
    },
    {
        key: 'frontend',
        title: 'Frontend Engineering',
        icon: <RocketOutlined />,
        color: '#41b883',
        summary: 'Building intuitive, visually appealing user interfaces',
        bullets: [
            'Design system implementation',
            'Animation & micro-interactions',
            'Cross-browser compatibility',
            'Web vitals optimization'
        ],
        tags: ['UI/UX', 'Design Systems', 'Web Vitals']
    },
    {
        key: 'mobile',
        title: 'Responsive & Mobile-First',
        icon: <MobileOutlined />,
        color: '#f97316',
        summary: 'Building scalable mobile apps',
        bullets: [
            'Mobile-first layouts',
            'Touch/gesture patterns',
            'Progressive enhancement',
            'Media performance'
        ],
        tags: ['Responsive', 'PWA', 'RWD']
    },
    {
        key: 'api',
        title: 'API Integration',
        icon: <ApiOutlined />,
        color: '#8b93ff',
        summary: 'Creating scalable APIs.',
        bullets: [
            'REST/GraphQL consumption',
            'Auth flows & tokens',
            'Error/Retry strategies',
            'Caching & pagination'
        ],
        tags: ['REST', 'GraphQL', 'Auth']
    },
    {
        key: 'cloud',
        title: 'Deployment & Hosting',
        icon: <CloudOutlined />,
        color: '#2dd4bf',
        summary: 'Deploying and hosting web apps with cloud services',
        bullets: [
            'Static & SPA hosting',
            'Env config & secrets',
            'Monitoring & logging',
            'Performance optimization'
        ],
        tags: ['Hosting', 'Monitoring']
    },
    {
        key: 'experiments',
        title: 'Prototyping & Experiments',
        icon: <ExperimentOutlined />,
        color: '#f472b6',
        summary: 'Creative solutions to complex problems',
        bullets: [
            'Clickable prototypes',
            'A/B testing setup',
            'User feedback loops',
            'Data analysis & insights'
        ],
        tags: ['Prototyping', 'UX']
    }
];

const Services = () => {
    return (
        <section className="services-section">
            <div className="services-inner">
                <header className="services-header">
                    <h2 className="services-heading">
                        My <span className="services-heading-accent">Services</span>
                    </h2>
                    <p className="services-subheading">
                        The services I offer
                    </p>
                </header>
                <div className="services-grid">
                    {SERVICES.map((service) => (
                        <ServiceCard
                            key={service.key}
                            title={service.title}
                            summary={service.summary}
                            icon={service.icon}
                            color={service.color}
                            bullets={service.bullets}
                            tags={service.tags}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;