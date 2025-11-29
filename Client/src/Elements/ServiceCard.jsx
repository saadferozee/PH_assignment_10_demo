import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';

const ServiceCard = ({serviceId}) => {

    const [service, setService] = useState('');

    useEffect(() => {
        fetch(`http://localhost:3000/services/${serviceId}`)
        .then(promise => promise.json())
        .then(result => setService(result));
    },[serviceId])

    const {name, price, photoURL} = service;


    return (
        <div className='border'>
            <h1>{name}</h1>
            <h3>{price}</h3>
            <img src={photoURL} alt="" />
        </div>
    );
};

export default ServiceCard;