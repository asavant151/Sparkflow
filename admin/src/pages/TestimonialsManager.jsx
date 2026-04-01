import React from 'react';
import CrudList from '../components/CrudList';

const TestimonialsManager = () => {
    return (
        <CrudList 
            title="Testimonials" 
            apiUrl="http://localhost:5000/api/testimonials" 
            fields={[
                { name: 'name', label: 'Client Name' },
                { name: 'role', label: 'Client Role (CEO, Founder...)' },
                { name: 'content', label: 'Review Content', type: 'textarea' },
                { name: 'image', label: 'Client Image URL', type: 'image' },
                { name: 'rating', label: 'Rating (1-5)', type: 'number', min: 1, max: 5 }
            ]}
        />
    );
};

export default TestimonialsManager;
