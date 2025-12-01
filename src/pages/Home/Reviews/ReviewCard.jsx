import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';

const ReviewCard = ({review}) => {
    const {userName, review: testimonial, user_photoURL} = review;
    return (
        <div className="max-w-sm mx-auto bg-base-100 shadow-md rounded-xl p-6 border">
      {/* Quote Icon */}
      <FaQuoteLeft className="text-teal-300 text-3xl mb-4" />

      {/* Description */}
      <p className=" mb-6">
        {testimonial}
      </p>

      <div className="border-t my-4"></div>

      {/* User Section */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-teal-800">
            <img src={user_photoURL} alt="" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{userName}</h3>
          <p className="text-sm text-gray-500">Senior Product Designer</p>
        </div>
      </div>
    </div>
    );
};

export default ReviewCard;