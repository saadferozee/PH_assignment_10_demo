import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import ServiceCard from '../Elements/ServiceCard';

const PopularServices = () => {

    const [serviceData, setServiceData] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/services')
            .then(res => res.json())
            .then(result => setServiceData(result))
            .catch(error => console.log(error))
    }, [])

    return (
        <div>
            <div className='border grid grid-cols-2 gap-6'>
                {
                    serviceData.map(service => <ServiceCard key={service._id} serviceId={service._id}></ServiceCard>)
                }
            </div>
        </div>
    );
};

export default PopularServices;