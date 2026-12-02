import React from 'react';
import emailjs from 'emailjs-com';
import ContactForm from '../components/molecules/ContactForm';
import PersonalInfo from '../components/molecules/PersonalInfo';
import './css/contact.css';

const Contact = () => {
    const handleSubmit = async (values) => {
        const templateParams = {
            subject: `New Message from ${values.firstName} ${values.lastName}`,
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            message: values.message
        };

        return emailjs.send(
            process.env.REACT_APP_SERVICE_ID,
            process.env.REACT_APP_TEMPLATE_ID,
            templateParams,
            process.env.REACT_APP_PUBLIC_KEY
        );
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-inner">
                <header className="contact-header">
                    <h2 className="contact-heading">
                        Get In <span className="contact-heading-accent">Touch</span>
                    </h2>
                    <p className="contact-subheading">
                    </p>
                </header>
                <div className="contact-grid">
                    <PersonalInfo />
                    <ContactForm onSubmit={handleSubmit} />
                </div>
            </div>
        </section>
    );
};

export default Contact;