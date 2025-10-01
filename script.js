// Course Data
const courses = [
  { id: 1, title: "HTML Basics", description: "Learn the structure of web pages.", completed: false },
  { id: 2, title: "CSS Fundamentals", description: "Style your web pages beautifully.", completed: false },
  { id: 3, title: "JavaScript Essentials", description: "Add interactivity to your website.", completed: false }
];

const courseList = document.getElementById("courses");
const courseDetails = document.getElementById("course-details");
const courseTitle = document.getElementById("course-title");
const courseDescription = document.getElementById("course-description");
const markCompleteBtn = document.getElementById("mark-complete");
const backBtn = document.getElementById("back-btn");

let selectedCourse = null;

// Render Courses
function renderCourses() {
  courseList.innerHTML = "";
  courses.forEach(course => {
    const li = document.createElement("li");
    li.textContent = course.title + (course.completed ? " ✅" : "");
    li.addEventListener("click", () => showCourseDetails(course));
    courseList.appendChild(li);
  });
}

// Show Course Details
function showCourseDetails(course) {
  selectedCourse = course;
  courseTitle.textContent = course.title;
  courseDescription.textContent = course.description;
  markCompleteBtn.textContent = course.completed ? "Completed ✅" : "Mark as Completed";
  
  document.getElementById("course-list").classList.add("hidden");
  courseDetails.classList.remove("hidden");
}

// Mark as Completed
markCompleteBtn.addEventListener("click", () => {
  if (selectedCourse) {
    selectedCourse.completed = true;
    markCompleteBtn.textContent = "Completed ✅";
    renderCourses();
  }
});

// Back to Course List
backBtn.addEventListener("click", () => {
  courseDetails.classList.add("hidden");
  document.getElementById("course-list").classList.remove("hidden");
});

// Initialize
renderCourses();
