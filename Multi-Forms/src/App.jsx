
import { useEffect, useState } from "react";

const initialData = {
  personal: { name: "", email: "", phone: "" },
  address: { city: "", country: "", street: "" },
  education: { degree: "", university: "" },
  experience: { company: "", position: "" },
};

const steps = [
  { key: "personal", title: "Personal Information", icon: "👤" },
  { key: "address", title: "Address Information", icon: "📍" },
  { key: "education", title: "Education Information", icon: "🎓" },
  { key: "experience", title: "Experience Information", icon: "💼" },
];

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem("multiFormData");
    return saved ? JSON.parse(saved) : initialData;
  });



  useEffect(() => {
    localStorage.setItem("multiFormData", JSON.stringify(formData));
    localStorage.setItem(
      "completedSteps",
      JSON.stringify(completedSteps)
    );
  }, [formData, completedSteps]);

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleNext = (e) => {
    e.preventDefault();

   

   

    setCurrentStep((prev) => prev + 1);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleEdit = (index) => {
    setCurrentStep(index);
  };

  const currentKey = steps[currentStep]?.key;

  const fields = {
    personal: [
      { name: "name", label: "Full Name", placeholder: "Enter your full name" },
      { name: "email", label: "Email Address", type: "email", placeholder: "example@gmail.com" },
      { name: "phone", label: "Phone Number", placeholder: "Enter your phone number" },
    ],
    address: [
      { name: "city", label: "City", placeholder: "Enter your city" },
      { name: "country", label: "Country", placeholder: "Enter your country" },
      { name: "street", label: "Street Address", placeholder: "Enter your street" },
    ],
    education: [
      { name: "degree", label: "Degree", placeholder: "Enter your degree" },
      { name: "university", label: "University", placeholder: "Enter your university" },
    ],
    experience: [
      { name: "company", label: "Company", placeholder: "Enter company name" },
      { name: "position", label: "Position", placeholder: "Enter your position" },
    ],
  };

  const progress = ((completedSteps.length) / steps.length) * 100;

  // FINAL SUMMARY
  if (currentStep === steps.length) {
    return (
      <div className="min-h-screen bg-slate-100 px-4 py-12">
        <div className="mx-auto max-w-3xl">

          <div className="mb-8 text-center">
            <div className="mb-4 text-5xl">🎉</div>
            <h1 className="text-3xl font-bold text-slate-800">
              Registration Summary
            </h1>
            <p className="mt-2 text-slate-500">
              Review your information and make changes if needed.
            </p>
          </div>

          <div className="space-y-5">
            {steps.map((step, index) => (
              <div
                key={step.key}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{step.icon}</span>
                    <h2 className="text-lg font-bold text-slate-800">
                      {step.title}
                    </h2>
                  </div>

                  <button
                    onClick={() => handleEdit(index)}
                    className="rounded-lg bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-100"
                  >
                    Edit ✏️
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {Object.entries(formData[step.key]).map(
                    ([key, value]) => (
                      <div key={key}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          {key}
                        </p>
                        <p className="mt-1 font-medium text-slate-700">
                          {value || "Not provided"}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrentStep(0)}
            className="mt-8 w-full rounded-xl border border-slate-300 bg-white py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            ← Back to First Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">

      <div className="mx-auto max-w-3xl">

        {/* HEADER */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-extrabold text-slate-800 sm:text-4xl">
            Multi-Step Form
          </h1>
          <p className="mt-3 text-slate-500">
            Complete each section to finish your registration.
          </p>
        </div>

        {/* PROGRESS BAR */}
        <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-4 flex justify-between">
            <span className="font-semibold text-slate-700">
              Your Progress
            </span>
            <span className="font-bold text-indigo-600">
              {Math.round(progress)}%
            </span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-6 grid grid-cols-4 gap-2">
            {steps.map((step, index) => (
              <div key={step.key} className="text-center">
                <div
                  className={`mx-auto flex h-10 w-10 items-center justify-center rounded-full font-bold ${
                    completedSteps.includes(step.key)
                      ? "bg-green-500 text-white"
                      : currentStep === index
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {completedSteps.includes(step.key) ? "✓" : index + 1}
                </div>

                <p className="mt-2 hidden text-xs font-medium text-slate-600 sm:block">
                  {step.title.split(" ")[0]}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FORM CARD */}
        <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-10">

          <div className="mb-8">
            <span className="text-sm font-semibold text-indigo-600">
              STEP {currentStep + 1} OF {steps.length}
            </span>

            <h2 className="mt-2 text-2xl font-bold text-slate-800">
              {steps[currentStep].icon} {steps[currentStep].title}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Please provide your information below.
            </p>
          </div>

          <form onSubmit={handleNext}>

            <div className="space-y-6">
              {fields[currentKey].map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    {field.label}
                  </label>

                  <input
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    value={formData[currentKey][field.name]}
                    onChange={(e) =>
                      handleChange(
                        currentKey,
                        field.name,
                        e.target.value
                      )
                    }
                    required
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                  />
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="mt-10 flex items-center justify-between gap-4">

              {currentStep > 0 ? (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-100"
                >
                  ← Previous
                </button>
              ) : (
                <div />
              )}

              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white shadow-md transition hover:bg-indigo-700 active:scale-95"
              >
                {currentStep === steps.length - 1
                  ? "Finish ✓"
                  : "Next Step →"}
              </button>

            </div>
          </form>
        </div>

 

      </div>
    </div>
  );
}

export default App;
