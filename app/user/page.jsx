import React from 'react';

const UserPage = async() => {
    const res =await fetch ("http://localhost:8000/user")
    const data = await res.json()
    console.log(data)
    return (
        <div className='grid grid-cols-3 gap-5'>
    
            {
                data.map(d=><div className='border-2 p-5' key={d.id}>
                        <h2>{d.name}</h2>
                        <h2>{d.email}</h2>
                </div>)
            }
        </div>
    );
};

export default UserPage;