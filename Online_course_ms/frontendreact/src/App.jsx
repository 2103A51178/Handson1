import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api/courses";

function App() {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({
    courseCode: "",
    courseName: "",
    category: "",
    duration: ""
  });
  const [editId, setEditId] = useState(null);

  // Load courses
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setCourses(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
    } else {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
    }

    setForm({ courseCode: "", courseName: "", category: "", duration: "" });
    setEditId(null);
    fetchCourses();
  };

  const handleEdit = (course) => {
    setForm(course);
    setEditId(course._id);
  };

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete?")) {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      fetchCourses();
    }
  };

  return (
    <div className="container">
      <h1>📘 Online Course Management</h1>

      <form className="course-form" onSubmit={handleSubmit}>
        <input name="courseCode" placeholder="Course Code" value={form.courseCode} onChange={handleChange} required />
        <input name="courseName" placeholder="Course Name" value={form.courseName} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <input name="duration" type="number" placeholder="Duration (hours)" value={form.duration} onChange={handleChange} required />

        <button type="submit">
          {editId ? "Update Course" : "Add Course"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Category</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course._id}>
              <td>{course.courseCode}</td>
              <td>{course.courseName}</td>
              <td>{course.category}</td>
              <td>{course.duration}</td>
              <td>
                <button className="edit" onClick={() => handleEdit(course)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(course._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
