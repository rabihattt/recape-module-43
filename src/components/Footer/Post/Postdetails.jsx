import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';

const Postdetails = () => {
    const details = useLoaderData()
    let navigate = useNavigate()
    const {title , body} =details
    const handeler =()=>{
        navigate(-1)

    }
    return (
        <div>
            <h3>Title :{title} </h3>
            <p>Body :{body} </p>
            <button onClick={handeler}>go back</button>
        </div>
    );
};

export default Postdetails;