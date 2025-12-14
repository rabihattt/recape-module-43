import React from 'react';
import { useLoaderData } from 'react-router';
import Oneuser from './Oneuser';

const User = () => {
    const users = useLoaderData()
  
    
    return (
        <div>
            <h1>this is user page</h1>
            {
                users.map(user => <Oneuser  user= {user} key={user.id} ></Oneuser> )
            }
        </div>
    );
};

export default User;