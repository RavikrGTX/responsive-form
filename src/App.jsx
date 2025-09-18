import React, { useState, useEffect } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import StepIndicator from "./components/StepIndicator";
import FormNavigation from "./components/Navigation";

const initialData = {
  name: "",
  email: "",
  phone: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zip: "",
};

const App = () => {
  const [formData, setFormData] = useState(initialData);
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const savedData = localStorage.getItem("formData");
    if (savedData) {
      try {
        setFormData(JSON.parse(savedData));
      } catch (err) {
        console.error("Failed to parse saved form data", err);
      }
    }
  }, []);

  useEffect(() => {
    if (JSON.stringify(formData) !== JSON.stringify(initialData)) {
      localStorage.setItem("formData", JSON.stringify(formData));
    }
  }, [formData]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    validateField(field, value);
  };

  const validateField = (field, value) => {
    let error = "";

    if (field === "name") {
      if (!value.trim()) {
        error = "Name is required";
      } else if (!/^[a-zA-Z\s]{2,}$/.test(value)) {
        error = "Enter a valid name (letters only, min 2 characters)";
      }
    } else if (field === "email") {
      if (!value.trim()) {
        error = "Email is required";
      } else if (!/^\S+@\S+\.\S+$/.test(value)) {
        error = "Enter a valid email address";
      }
    } else if (field === "phone") {
      if (!value.trim()) {
        error = "Phone number is required";
      } else if (!/^[6-9]\d{9}$/.test(value)) {
        error = "Enter a valid 10-digit phone number";
      }
    } else if (field === "address1") {
      if (!value.trim()) {
        error = "Address Line 1 is required";
      }
    } else if (field === "city") {
      if (!value.trim()) {
        error = "City is required";
      }
    } else if (field === "state") {
      if (!value.trim()) {
        error = "State is required";
      }
    } else if (field === "zip") {
      if (!value.trim()) {
        error = "Zip code is required";
      } else if (!/^\d{5,6}$/.test(value)) {
        error = "Enter a valid zip code";
      }
    }

    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const isStepValid = () => {
    const requiredFieldsStep1 = ["name", "email", "phone"];
    const requiredFieldsStep2 = ["address1", "city", "state", "zip"];

    const fieldsToCheck =
      step === 1 ? requiredFieldsStep1 : step === 2 ? requiredFieldsStep2 : [];

    return fieldsToCheck.every((field) => {
      const value = formData[field];
      const error = errors[field];
      return value && !error;
    });
  };

  const handleNext = () => {
    if (isStepValid()) {
      setStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setStep((prev) => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    localStorage.removeItem("formData");
    setFormData(initialData);
    setErrors({});
    setStep(1);
  };

  return (
    <div className="max-w-lg mx-auto p-6 bg-white rounded-md shadow-lg mt-[30vh]">
      <h2 className="text-2xl font-bold mb-4 text-center">Form</h2>

      <StepIndicator step={step} />

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <Step1 data={formData} onChange={handleChange} errors={errors} />
        )}
        {step === 2 && (
          <Step2 data={formData} onChange={handleChange} errors={errors} />
        )}
        {step === 3 && <Step3 data={formData} />}

        <FormNavigation
          step={step}
          onNext={handleNext}
          onBack={handleBack}
          isNextDisabled={!isStepValid()}
        />
      </form>
    </div>
  );
};

export default App;
