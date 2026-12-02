import React from 'react';
import PropTypes from 'prop-types';
import './css/TextField.css';

const TextField = ({
                       id,
                       name,
                       label,
                       type,
                       value,
                       onChange,
                       onBlur,
                       placeholder,
                       error,
                       multiline,
                       rows,
                       maxLength,
                       autoComplete
                   }) => {
    const errorId = `${id}-error`;
    const sharedProps = {
        id,
        name,
        value,
        onChange,
        onBlur,
        placeholder,
        maxLength,
        autoComplete,
        className: `text-field-input${error ? ' text-field-input-error' : ''}`,
        'aria-invalid': error ? 'true' : 'false',
        'aria-describedby': error ? errorId : undefined
    };

    return (
        <div className="text-field">
            <label className="text-field-label" htmlFor={id}>
                {label}
            </label>
            {multiline ? (
                <textarea rows={rows} {...sharedProps} />
            ) : (
                <input type={type} {...sharedProps} />
            )}
            <div className="text-field-footer">
                <span id={errorId} className="text-field-error" role="alert">
                    {error}
                </span>
                {multiline && maxLength && (
                    <span className="text-field-count">
                        {value.length}/{maxLength}
                    </span>
                )}
            </div>
        </div>
    );
};

TextField.propTypes = {
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    type: PropTypes.string,
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
    onBlur: PropTypes.func,
    placeholder: PropTypes.string,
    error: PropTypes.string,
    multiline: PropTypes.bool,
    rows: PropTypes.number,
    maxLength: PropTypes.number,
    autoComplete: PropTypes.string
};

TextField.defaultProps = {
    type: 'text',
    multiline: false,
    rows: 6,
    error: ''
};

export default TextField;