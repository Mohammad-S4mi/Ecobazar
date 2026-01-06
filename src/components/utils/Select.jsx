import React from 'react';

const Select = ({options,name,className}) => {
    return (
        <select name={name} className= {`${className} text-xs text-gray-scale-gray-600`}>
                    {
                        options?.map((option => <option key={option.value} value={option.value}>{option.label}</option>))
                    }
                </select>
    );
};

export default Select;