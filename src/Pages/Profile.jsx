import React from 'react';
import { FaPaperPlane } from "react-icons/fa";
import { Link } from 'react-router';

const Profile = () => {
    return (
        <div className=' w-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 py-32'>
            <div className=' flex justify-center items-center gap-3 text-5xl font-semibold animate-bounce'>
                <FaPaperPlane />
                <h1>Profile is Coming Soon</h1>
            </div>
            <p className='text-sm text-center mt-5 mb-7'>Stay tuned! We're crafting something amazing for you</p>
                <div className='text-center'>
                    <Link to={`/`} className="btn btn-info btn-outline text-center">Go Home</Link>
                </div>
        </div>
    );
};

export default Profile;