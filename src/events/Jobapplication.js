import { useState } from "react";

export default function Jobapplication() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    experience: "",
    skills: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      `Application Submitted Successfully!\n\n
Name: ${formData.name}
Email: ${formData.email}
Role: ${formData.role}
Experience: ${formData.experience}
Skills: ${formData.skills}`
    );

    // Reset form
    setFormData({
      name: "",
      email: "",
      role: "",
      experience: "",
      skills: ""
    });
  }

  return (
    <>
      <h2>Job Application Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          required
        >
          <option value="">Select Role</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
        </select>

        <br /><br />

        <input
          type="number"
          name="experience"
          placeholder="Years of Experience"
          value={formData.experience}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="skills"
          placeholder="Enter your skills"
          value={formData.skills}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Apply Now</button>
      </form>
    </>
  );
}
