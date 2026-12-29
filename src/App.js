// import React from 'react'
// import Student from './Components/Student'

// function App() {
//   return (
//     <div>
//       <Student Name="Ajay" Department="CSE" CGPA="8.01"/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import Employees from './Components/Employees'

// function App() {
//   return (
//     <div>
//       <Employees/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import CourseDashboard from './Components/CourseDashboard'

// function App() {
//   return (
//     <div>
//       <CourseDashboard/>
//     </div>
//   )
// }

// export default App

// import './App.css'
// import CourseDashboard from './Components/CourseDashboard'

// function App() {
//   return (
//     <div className="App">
//       <CourseDashboard />
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import CounterApplication from './Components/CounterApplication'
// import './App.css'

// function App() {
//   return (
//     <div className='App'>
//       <CounterApplication/>
//     </div>
//   )
// }

// export default App

// import React from 'react'
// import './App.css'
// import UserRegistration from './Components/UserRegistration'

// function App() {
//   return (
//     <div className='App'>
//       <UserRegistration />
//     </div>
//   )
// }

// export default App

// import { useContext } from 'react'
// import './App.css'
// import { ThemeContext, ThemeProvider } from './Module2/ThemeContext'
// import Header from './Module2/Header'
// import Dashboard from './Module2/Dashboard'
// import Footer from './Module2/Footer'

// function Page() {
//   const { theme } = useContext(ThemeContext)

//   return (
//     <div className={`App ${theme}`}>
//       <Header />
//       <Dashboard />
//       <Footer />
//     </div>
//   )
// }

// function App() {
//   return (
//     <ThemeProvider>
//       <Page />
//     </ThemeProvider>
//   )
// }

// export default App

// import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
// import './App.css'
// import Home from './Module2.1/Home'
// import About from './Module2.1/About'
// import Contact from './Module2.1/Contact'

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="App">
//         <nav>
//           <Link to="/">Home</Link> |{' '}
//           <Link to="/about">About</Link> |{' '}
//           <Link to="/contact">Contact</Link>
//         </nav>

//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   )
// }

// export default App

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import StudentDetails from './Module2.2/StudentDetails'

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav>
          <Link to="/student/101">Student 101</Link> |{' '}
          <Link to="/student/102">Student 102</Link>
        </nav>

        <Routes>
          <Route path="/student/:id" element={<StudentDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App