import { useState } from "react";

const languageOptions = ["English", "Urdu", "Punjabi", "Arabic"];
const courseOptions = ["BSCS", "BSIT", "BSSE"];

const initialData = {
  name: "",
  email: "",
  languages: [],
  course: "",
};

const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

export default function App() {
  const [student, setStudent] = useState(initialData);
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setStudent((prev) => ({ ...prev, [name]: value }));
  };

  const handleLanguage = (e) => {
    const { value, checked } = e.target;
    setStudent((prev) => ({
      ...prev,
      languages: checked
        ? [...prev.languages, value]
        : prev.languages.filter((lang) => lang !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (student.languages.length === 0) {
      alert("Kam az kam aik language select karo");
      return;
    }

    console.log(student);
    setSubmitted(student);
    setStudent(initialData);
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 text-gray-800">
      <div className="mx-auto max-w-md space-y-6">
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl bg-white p-6 shadow-md"
        >
          <h2 className="text-center text-2xl font-bold">Student Form</h2>

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={student.name}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={student.email}
            onChange={handleChange}
            className={inputClass}
            required
          />

          <div>
            <p className="mb-2 font-medium">Languages you can speak:</p>
            <div className="grid grid-cols-2 gap-2">
              {languageOptions.map((lang) => (
                <label
                  key={lang}
                  className="flex cursor-pointer items-center gap-2"
                >
                  <input
                    type="checkbox"
                    value={lang}
                    checked={student.languages.includes(lang)}
                    onChange={handleLanguage}
                    className="h-4 w-4 accent-blue-600"
                  />
                  {lang}
                </label>
              ))}
            </div>
          </div>

          <sel
            ect
            name="course"
            value={student.course}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select course</option>
            {courseOptions.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </sel>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            Submit
          </button>
        </form>

        {submitted && (
          <div className="space-y-1 rounded-xl border border-green-300 bg-green-50 p-6">
            <h3 className="text-lg font-bold text-green-700">Submitted Data</h3>
            <p>
              <b>Name:</b> {submitted.name}
            </p>
            <p>
              <b>Email:</b> {submitted.email}
            </p>
            <p>
              <b>Languages:</b> {submitted.languages.join(", ")}
            </p>
            <p>
              <b>Course:</b> {submitted.course}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
