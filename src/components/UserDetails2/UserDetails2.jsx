import React, { use } from 'react';

const UserDetails2 = ({userpromise}) => {
    const user = use(userpromise)
    const {username , phone} = user
    return (
        <div>
            <p><small>username :{username} </small></p>
            <p><small>phone :{phone} </small></p>
            
        </div>
    );
};

export default UserDetails2;