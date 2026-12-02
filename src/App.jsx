import { useState } from 'react';
import Header from './component/header'
import Footer from './component/footer'
import HomePage from './component/home'
import GalleryPage from './component/gallery'
import ServicesPage from './component/services'
import AboutPage from './component/about'
import ContactPage from './component/contact'
import { Routes, Route } from "react-router-dom";
import './App.css'

// function Greet({ name }) {
//   // or we could just write props instead of { name } and then use props.name instead of name
//   return (
//     <>
//       <h1>Hello world, my name is {name}</h1>
//     </>
//   )
// }

function TodoList() {
  const todoList = [
    { id: 1, text: "Learn JSX" },
    { id: 2, text: "Learn React" },
    { id: 3, text: "React to react" }
  ]

  return (
    <>
      {todoList.map(todo => <p key={todo.id}>{todo.text}</p>)}
    </>
  )
  // react doesn't take forEach? tried it & it didn't work
}

// function AboutPage() {
//   return (
//     <>
//       <h3>/about</h3>
//     </>
//   )
// }

// function ContactPage() {
//   return (
//     <>
//       <h3>/contact</h3>
//     </>
//   )
// }

function App() {
  // const [showGreeting, setShowGreeting] = useState(false);

  const name = "Pedro";
  // const age = "20";

  // function toggleGreeting() {
  //   if (showGreeting) {
  //     setShowGreeting(false);
  //   } else {
  //     setShowGreeting(true);
  //   }
  // }

  // setShowGreeting(!showGreeting), this is a shortcut for the code above, but it is not recommended to use this method because it can lead to unexpected behavior if the state is updated asynchronously.;

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage name={name} />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App;
