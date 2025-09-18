import React from 'react';

const Step3 = ({ data }) => {
  return (
    <div className=" flex flex-col items-center mb-6">
      <h3 className="text-xl font-semibold mb-4">Review Information</h3>
      <pre className="bg-gray-100 p-4 rounded">{JSON.stringify(data,null,5)}</pre>
      <button 
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded mt-4 hover:bg-green-600"
      >
        Submit
      </button>
    </div>
  );
};

export default Step3;
