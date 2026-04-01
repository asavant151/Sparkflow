import React from 'react';
import CrudList from '../components/CrudList';

const ServicesManager = () => {
    return (
        <CrudList 
            title="Services" 
            apiUrl="http://localhost:5000/api/services" 
            fields={[
                { name: 'title', label: 'Service Title' },
                { name: 'description', label: 'Service Description', type: 'textarea' },
                { name: 'image', label: 'Service Icon / Thumbnail', type: 'image' },
                { name: 'bannerImage', label: 'Service Banner Image (Wide)', type: 'image' }
            ]}
        />
    );
};

export default ServicesManager;
