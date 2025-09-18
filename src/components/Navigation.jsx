const Navigation = ({ step, isNextDisabled, onNext, onBack }) => (
  <div className="flex justify-around  mt-6">
    {step > 1 && (
      <button
        onClick={onBack}
        type="button"
        className="bg-gray-300 hover:bg-blue-800 px-4 py-2 rounded"
      >
        Back
      </button>
    )}
    {step < 3 && (
      <button
        onClick={onNext}
        type="button"
             className={  `px-4 py-2 rounded  ${isNextDisabled ? 'bg-gray-300 cursor-not-allowed' : 'bg-blue-500 text-white'}`}
             
      >
        Next
      </button>
    )}
  </div>
);

export default Navigation;
