import Image from "next/image";
import "./global.css";
export default function Home() {
      const now = new Date();
   const date = now.toLocaleDateString(); // e.g., "11/8/2025"
    const time = now.toLocaleTimeString();
  return (
    <div className="bodyContainer">
      <div className="container">
        <h1 style={{ color: "white", fontWeight: "bold" }}>My TO-DO List</h1>
        <div className="inputboxcontainer">
          <input
            type="text"
            className="inputBox"
            placeholder="Add New Task"
            style={{ color: "white", paddingLeft: "30px" }}
          />
          <button className="btn">+ Add</button>
        </div>

        {/* // from here the map will start */}
        <div className="inputboxcontainer">
          <div className="listBox">
            <div className="listContainer">
              <div className="checkBoxcontainer">
                <input type="checkbox" />
                <p className="title">Title</p>
                <p className="title">{time}</p>
                <p className="title">{date}</p>
              </div>
              <div className="checkBoxcontainer">
                <button className="btn edit">Edit</button>
                <button className="btn delete">Delete</button>
              </div>
            </div>
          </div>
        </div>
        
        {/* // from here the map will end */}
      </div>
    </div>
  );
}
