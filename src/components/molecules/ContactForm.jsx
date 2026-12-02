import React, { useState } from 'react';
import PropTypes from 'prop-types';
import TextField from '../atoms/TextField';
import Button from '../atoms/Button';
import './css/ContactForm.css';

const INITIAL_VALUES = { firstName: '', lastName: '', email: '', message: '' };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validate = (values) => {
    const errors = {};

    if (!values.firstName.trim()) errors.firstName = 'Please enter your first name.';
    if (!values.lastName.trim()) errors.lastName = 'Please enter your last name.';

    if (!values.email.trim()) {
        errors.email = 'Please enter your email.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
        errors.email = 'Please enter a valid email address.';
    }

    if (!values.message.trim()) {
        errors.message = 'Please enter a message.';
    } else if (values.message.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters long.';
    }

    return errors;
};

const ContactForm = ({ onSubmit }) => {
    const [values, setValues] = useState(INITIAL_VALUES);
    const [touched, setTouched] = useState({});
    const [status, setStatus] = useState('idle');

    const errors = validate(values);
    const errorFor = (name) => (touched[name] ? errors[name] : '');

    const handleChange = (event) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        if (status === 'success' || status === 'error') setStatus('idle');
    };

    const handleBlur = (event) => {
        const { name } = event.target;
        setTouched((prev) => ({ ...prev, [name]: true }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setTouched({ firstName: true, lastName: true, email: true, message: true });
        if (Object.keys(errors).length > 0) return;

        setStatus('sending');
        try {
            await onSubmit(values);
            setStatus('success');
            setValues(INITIAL_VALUES);
            setTouched({});
        } catch (error) {
            console.error('Form submission error:', error);
            setStatus('error');
        }
    };

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form-row">
                <TextField
                    id="firstName"
                    name="firstName"
                    label="First name"
                    placeholder="First name"
                    autoComplete="given-name"
                    value={values.firstName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errorFor('firstName')}
                />
                <TextField
                    id="lastName"
                    name="lastName"
                    label="Last name"
                    placeholder="Last name"
                    autoComplete="family-name"
                    value={values.lastName}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    error={errorFor('lastName')}
                />
            </div>
            <TextField
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="you@example.com"
                autoComplete="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errorFor('email')}
            />
            <TextField
                id="message"
                name="message"
                label="Message"
                placeholder="Your message here..."
                multiline
                rows={6}
                maxLength={1000}
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                error={errorFor('message')}
            />
            <Button type="submit" variant="primary" fullWidth disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send message'}
            </Button>
            <p
                className={`contact-form-status contact-form-status-${status}`}
                role="status"
                aria-live="polite"
            >
                {status === 'success' && 'Message sent successfully!'}
                {status === 'error' && 'Failed to send message. Please try again.'}
            </p>
        </form>
    );
};

ContactForm.propTypes = {
    onSubmit: PropTypes.func.isRequired
};

export default ContactForm;