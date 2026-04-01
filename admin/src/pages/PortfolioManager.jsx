import React from 'react';
import CrudList from '../components/CrudList';

const PortfolioManager = () => {
    return (
        <CrudList 
            title="Portfolio" 
            apiUrl="http://localhost:5000/api/portfolio" 
            fields={[
                { name: 'title', label: 'Work Title' },
                { name: 'category', label: 'Work Category' },
                { name: 'image', label: 'Work Image URL', type: 'image' },
                { name: 'link', label: 'Project Link' }
            ]}
        />
    );
};

export default PortfolioManager;
