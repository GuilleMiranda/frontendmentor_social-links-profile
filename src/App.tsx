import avatar from "./assets/images/avatar-jessica.jpeg";

function App() {
  return (
    <div className="container">
      <img src={avatar} alt="Photo of the user" />
      <h1>Jessica Randall</h1>
      <p className="location-text">London, United Kingdom</p>
      <p className="user-description">"Front-end developer and avid reader."</p>

      <a href="https://github.com/GuilleMiranda" className="button">
        GitHub
      </a>
      <a
        href="https://www.frontendmentor.io/profile/GuilleMiranda"
        className="button"
      >
        Frontend Mentor
      </a>
      <a href="https://www.linkedin.com/in/guillemiranda" className="button">
        LinkedIn
      </a>
      <a href="" className="button">
        Twitter
      </a>
      <a href="" className="button">
        Instagram
      </a>
    </div>
  );
}

export default App;
