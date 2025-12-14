import React, { use } from 'react';

const User2 = ({user2}) => {
    const users = use(user2)
    console.log(users)
    return (
        <div>
            <p>user2 data</p>
        </div>
    );
};

export default User2;