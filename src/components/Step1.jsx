import React from 'react'

const Step1 = ({ data, onChange, errors }) => {
    return (
    <>
      <div className="mb-4">
        <label className="block font-medium">Name</label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
      </div>

      <div className="mb-4">
        <label className="block font-medium">Email</label>
        <input
          type="email"
          value={data.email}
          onChange={(e) => onChange('email', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
      </div>

      <div className="mb-4">
        <label className="block font-medium">Phone</label>
        <input
         
          type="text"
          value={data.phone}
          onChange={(e) => onChange('phone', e.target.value)}
          className="w-full border px-3 py-2 rounded mt-1"
        />
        {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
      </div>
    </>
  );
}

export default Step1