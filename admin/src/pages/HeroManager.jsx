import React from 'react';
import CrudList from '../components/CrudList';

const HeroManager = () => {
    return (
        <CrudList 
            title="Hero" 
            apiUrl="http://localhost:5000/api/hero" 
            fields={[
                { name: 'topTitle', label: 'Top Small Title' },
                { name: 'mainTitle', label: 'Main Gold Title' },
                { name: 'bottomTitle', label: 'Bottom Description' },
                { name: 'backgroundImage', label: 'Background Image URL', type: 'image' },
                { 
                    name: 'buttons', 
                    label: 'Buttons', 
                    type: 'array',
                    subFields: [
                        { name: 'text', label: 'Button Text' },
                        { name: 'link', label: 'Button Link' }
                    ]
                }
            ]}
        />
    );
};

export default HeroManager;
