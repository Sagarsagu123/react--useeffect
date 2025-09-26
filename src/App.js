import React, { useEffect, useState } from 'react';
import './style.css';

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []); // ✅ run only once on mount

  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
      <ul>
        {data.map((i,index) => (
          <li key={i.id}>
            {i.id} <br />
            {i.title}
          </li>
        ))}
      </ul>
    </div>
  );
}
