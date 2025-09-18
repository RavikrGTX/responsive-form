import React from 'react';

const Step2 = ({ data, onChange, errors }) => {
  return (
    <>
      <div className="mb-4">
        <label className="block font-medium">Address Line 1</label>
        <input
          value={data.address1}
          onChange={(e) => onChange('address1', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.address1 && <p className="text-red-500 text-sm">{errors.address1}</p>}
      </div>

      <div className="mb-4">
        <label className="block font-medium">Address Line 2</label>
        <input
          value={data.address2}
          onChange={(e) => onChange('address2', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
      </div>

      <div className="mb-4">
        <label className="block font-medium">City</label>
        <input
          value={data.city}
          onChange={(e) => onChange('city', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.city && <p className="text-red-500 text-sm">{errors.city}</p>}
      </div>

      <div className="mb-4">
        <label className="block font-medium">State</label>
        <input
          value={data.state}
          onChange={(e) => onChange('state', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.state && <p className="text-red-500 text-sm">{errors.state}</p>}
      </div>

      <div className="mb-4">
        <label className="block font-medium">Zip</label>
        <input
          value={data.zip}
          onChange={(e) => onChange('zip', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.zip && <p className="text-red-500 text-sm">{errors.zip}</p>}
      </div>
    </>
  );
};

export default Step2;
