import React from 'react';
import CrudList from '../components/CrudList';

const BlogManager = () => {
    return (
        <CrudList 
            title="Blog" 
            apiUrl="http://localhost:5000/api/blogs" 
            fields={[
                { name: 'title', label: 'Blog Title' },
                { name: 'content', label: 'Blog Content', type: 'textarea' },
                { name: 'image', label: 'Blog Image URL', type: 'image' },
                { name: 'author', label: 'Author Name' },
                { name: 'date', label: 'Post Date', type: 'date' }
            ]}
        />
    );
};

export default BlogManager;
