import "./App.css";

import { useState, useEffect } from "react"; // <-- Activated this so useState and useEffect work
import Herosection from "./component/herosection";

function App() {
  const [count] = useState(0);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const response = await fetch("https://dummyjson.com/products/search?q=phone");
      const data = await response.json();
      setUsers(data.products);
    };
    fetchUsers();
  }, []);

  console.log(users);

  useEffect(() => {
    console.log("useEffect ");
  }, [count]);

  return (
    <>
    
      <Herosection />



      <div className="container grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        {users.map((item) => (
          <div key={item.id} className="main border p-4 rounded shadow">
            <img src={item.images[0]} alt={item.title} className="w-full h-48 object-contain" />
            <p className="font-bold mt-2">{item.title}</p>
            <p className="text-sm text-gray-600">{item.description}</p>
            <p className="text-green-600 font-semibold">${item.price}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
