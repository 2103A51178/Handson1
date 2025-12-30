const API_URL = 'http://localhost:3000/api/courses';

function CourseList({ courses, fetchCourses, setSelectedCourse }) {
  const deleteCourse = async id => {
    const confirmDelete = window.confirm('Are you sure you want to delete this course?');
    if (!confirmDelete) return;

    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    fetchCourses();
  };

  return (
    <>
      <h2>Course List</h2>

      <table border="2" cellPadding="8">
        <thead>
          <tr>
            <th>Course Code</th>
            <th>Course Name</th>
            <th>Category</th>
            <th>Duration</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan="5">No courses available</td>
            </tr>
          ) : (
            courses.map(course => (
              <tr key={course._id}>
                <td>{course.courseCode}</td>
                <td>{course.courseName}</td>
                <td>{course.category}</td>
                <td>{course.duration}</td>
                <td>
                  <button onClick={() => setSelectedCourse(course)}>Edit</button>
                  <button onClick={() => deleteCourse(course._id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </>
  );
}

export default CourseList;
