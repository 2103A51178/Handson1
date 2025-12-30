import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000/api/courses';

function CourseForm({ fetchCourses, selectedCourse, setSelectedCourse }) {
  const [formData, setFormData] = useState({
    courseCode: '',
    courseName: '',
    category: '',
    duration: ''
  });

  // Populate form when editing
  useEffect(() => {
    if (selectedCourse) {
      setFormData(selectedCourse);
    }
  }, [selectedCourse]);

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (selectedCourse) {
      // UPDATE
      await fetch(`${API_URL}/${selectedCourse._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    } else {
      // CREATE
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    }

    setFormData({
      courseCode: '',
      courseName: '',
      category: '',
      duration: ''
    });

    setSelectedCourse(null);
    fetchCourses();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{selectedCourse ? 'Update Course' : 'Add Course'}</h2>

      <input
        type="text"
        name="courseCode"
        placeholder="Course Code"
        value={formData.courseCode}
        onChange={handleChange}
        required
        disabled={!!selectedCourse}
      />

      <input
        type="text"
        name="courseName"
        placeholder="Course Name"
        value={formData.courseName}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="duration"
        placeholder="Duration (hours)"
        value={formData.duration}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {selectedCourse ? 'Update Course' : 'Add Course'}
      </button>
    </form>
  );
}

export default CourseForm;
