import React from 'react';
import PropTypes from 'prop-types';
import BlogCard from '../molecules/BlogCard';
import './css/BlogSection.css';

const BlogSection = ({ blogs }) => {
    return (
        <div className="blog-section">
            {blogs.map((blog) => (
                <BlogCard
                    key={blog.link}
                    image={blog.image}
                    title={blog.title}
                    link={blog.link}
                />
            ))}
        </div>
    );
};

BlogSection.propTypes = {
    blogs: PropTypes.arrayOf(
        PropTypes.shape({
            image: PropTypes.string.isRequired,
            title: PropTypes.string.isRequired,
            link: PropTypes.string.isRequired
        })
    ).isRequired
};

export default BlogSection;