import { useParams } from 'react-router-dom'

function StudentDetails() {
  const { id } = useParams()

  return <h2>Student ID: {id}</h2>
}

export default StudentDetails