import { useEffect, useState } from "react";



function App() {


  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })

  },[])

  if (loading) {
    return <p>Loading...</p>;
  }

  return (
    <>
    <div style={{
        border: "1px solid gray",
        padding: "15px",
        margin: "10px",
        borderRadius: "10px"
      }}><h1>Student Card App</h1></div>

      <button onClick={() => {
         setStudents([]);
         setLoading(true);
  fetch("https://jsonplaceholder.typicode.com/users")

    .then((res) => res.json())
    .then((data) => {
      setStudents(data);
      setLoading(false);
    })
   }}>
   Reload</button>
     

{students.map((student) => (

        <div style={{
          border: "1px solid gray",
          padding: "15px",
          margin: "10px",
          borderRadius: "10px"
        }} key={student.id}>
          <h3>{student.name}</h3>
          <p>Email {student.email}</p>
          <p>City {student.address.city}</p>
        </div>
      ))}

      
   
     </>


  );


}

export default App;