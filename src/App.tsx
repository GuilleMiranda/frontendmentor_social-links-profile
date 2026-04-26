import avatar from "./assets/images/avatar-jessica.jpeg";

function App() {
  return (
    <div className="container">
      <img src={avatar} alt="Photo of the user" />
      <h1>Jessica Randall</h1>
      <p className="location-text">London, United Kingdom</p>
      <p className="user-description">"Front-end developer and avid reader."</p>

      <button>GitHub</button>
      <button>Frontend Mentor</button>
      <button>LinkedIn</button>
      <button>Twitter</button>
      <button>Instagram</button>
    </div>
  );
}

export default App;
