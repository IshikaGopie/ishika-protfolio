import React from 'react';
import BlogSection from '../components/Organisms/BlogSection';
import './css/blog.css';

const BLOGS = [
    {
        image: 'https://cdn-images-1.medium.com/max/1024/1*9Xy6kQp5GkoADUs5UfjdtA.png',
        title: 'My Favourite Subreddits as a Developer',
        link: 'https://medium.com/@ishikagopie123/my-favourite-subreddits-as-a-developer-788e90dd6793?source=rss-4ba643129d83'
    },
    {
        image: 'https://cdn-images-1.medium.com/max/1024/1*LIZkoZZGzgt37YjFTlMOhA.png',
        title: 'My Experience with Using Test Driven Development (TDD)',
        link: 'https://medium.com/@ishikagopie123/my-experience-with-using-test-driven-development-tdd-95e6af173fdd?source=rss-4ba643129d83'
    }
];

const Blog = () => {
    return (
        <section className="blog-page-section">
            <div className="blog-page-inner">
                <header className="blog-page-header">
                    <h2 className="blog-page-heading">
                        My <span className="blog-page-heading-accent">Blogs</span>
                    </h2>
                    <p className="blog-page-subheading">
                        {BLOGS.length < 3
                            ? 'More blogs coming soon!'
                            : 'Notes on development, tools and what I am learning.'}
                    </p>
                </header>
                <BlogSection blogs={BLOGS} />
            </div>
        </section>
    );
};

export default Blog;