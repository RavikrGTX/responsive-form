import React from 'react';

const StepIndicator = ({ step }) => {
  const steps = ['Step 1', 'Step 2', 'Step 3'];

  return (
    <div className="flex justify-between mb-6">
      {steps.map((Step, index) => (
        <div
          key={index}
          className={`flex text-center py-2 border-b-4 ${
            step === index + 1
              ? 'border-blue-500 font-semibold text-blue-600'
              : 'border-gray-300 text-gray-500'
          }`}
        >
          {Step}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;
