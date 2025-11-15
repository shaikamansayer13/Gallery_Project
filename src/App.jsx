import React, { useEffect, useState } from "react";
import axios from "axios";
import Card from "./components/Card";
import "./index.css";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(3);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=12`
    );
    setUserData(response.data);
  }; 

  useEffect(() => {
    getData();
  }, [index]);

  return (
    <div className="gallery-app">
      <h1 className="title">Photo Gallery</h1>

      <div className="flex-gallery">
        {userData.length === 0 ? (
          <h3 className="loading">Generating...</h3>
        ) : (
          userData.map((elem, idx) => <Card key={idx} elem={elem} />)
        )}
      </div>

      <div className="pagination">
        <button
          className="pg-btn"
          style={{ opacity: index === 3 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 3) {
              setUserData([]);
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>

        <span className="page-number">Page {index - 2}</span>

        <button
          className="pg-btn"
          onClick={() => {
            setUserData([]);
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
