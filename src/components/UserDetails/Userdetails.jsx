import React from 'react';
import { useLoaderData } from 'react-router';

const Userdetails = () => {
    const user = useLoaderData()
    const {phone , website} = user
    return (
        <div>
            <h3>userdetaiils page</h3>
            <p>Phone :{phone} </p>
            <p>website :{website} </p>
            
        </div>
    );
};

export default Userdetails;