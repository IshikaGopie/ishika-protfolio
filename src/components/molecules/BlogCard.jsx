import React from 'react';
import PropTypes from 'prop-types';
import './css/BlogCard.css';

const BlogCard = ({ image, title, link }) => {
    return (
        <a
            className="blog-card"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
        >
            <div className="blog-card-media">
                <img className="blog-card-image" src={image} alt="" loading="lazy" />
            </div>
            <div className="blog-card-body">
                <h3 className="blog-card-title">{title}</h3>
                <span className="blog-card-link">Read on Medium</span>
            </div>
        </a>
    );
};

BlogCard.propTypes = {
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired
};

export default BlogCard;