import Header from './Header.jsx'
import Content from './Content.jsx'

const Course = ({ course }) => (
  <section className="course">
    <Header name={course.name} />
    <Content parts={course.parts} />
  </section>
)

export default Course
