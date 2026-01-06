import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';

const Rating = ({ 
  count = 0, 
  maxStars = 5,
  editable = false,
  onRatingChange,
  size = 'sm',
  color = 'text-branding-warning'
}) => {
  const [activeStars, setActiveStars] = useState(count);
  const [hoverStars, setHoverStars] = useState(0);

  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const handleClick = (starCount) => {
    if (editable) {
      setActiveStars(starCount);
      if (onRatingChange) {
        onRatingChange(starCount);
      }
    }
  };

  return (
    <div className={`flex gap-0.5 items-center ${editable ? 'cursor-pointer' : ''}`}>
      {[...Array(maxStars)].map((_, index) => {
        const starValue = index + 1;
        const isActive = starValue <= (hoverStars || activeStars);
        
        return (
          <FaStar
            key={index}
            className={`${sizeClasses[size]} ${
              isActive ? color : 'text-gray-300'
            } transition-colors duration-150`}
            onClick={() => handleClick(starValue)}
            onMouseEnter={() => editable && setHoverStars(starValue)}
            onMouseLeave={() => editable && setHoverStars(0)}
          />
        );
      })}
    </div>
  );
};

export default Rating;