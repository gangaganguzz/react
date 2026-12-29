
import './App.css'
import profileImage from './images/profilepic.jpg'

function App() {

  const name = "Ganga"

  const description = "I am a Python Full Stack Developer. I love learning new technologies."

  const externalImage = "https://i.pinimg.com/736x/a6/56/5c/a6565ccc504026d985e282e2b1cac0ab.jpg"

  return (

    <div className="container d-flex justify-content-center mt-5">

      <style>
        {`
          .profile-card {
            width: 600px;
            border: 2px solid #333;
            padding: 25px;
            background-color: #f0f8ff;
            border-radius: 15px;
          }

          .profile-image {
            width: 200px;
            height: 200px;
            object-fit: cover;
            display: block;
            margin: auto;
            border-radius: 10px;
          }
        `}
      </style>

      <div className="card p-3 text-center profile-card">

        <h2>{name}</h2>

        <p>{description}</p>

        <img
          src={profileImage}
          alt="Internal Profile"
          className="profile-image"
        />

        <img
          src={externalImage}
          alt="External Profile"
          className="profile-image"
        />

      </div>

    </div>
  )
}

export default App
