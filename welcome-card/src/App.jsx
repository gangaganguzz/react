import welcomeImage from './images/cute-cat.jpg'
import './App.css'

function App() {
  
  console.log("React app started");

  const userName = "Ganga"
  
  return (
    <div className="container mt-5">
      <div className="card p-4 text-center shadow">

        <h1 style={{ color: 'green', fontSize: '32px' }}>
          Welcome to React Learning, {userName}
        </h1>

        <img
          src={welcomeImage}
          className="img-fluid mx-auto"
          width="200"
          alt="Cute cat"
        />
         
          <img
         src="https://i.pinimg.com/736x/a3/5e/a3/a35ea324da469cd8879c36a9d3edb3ce.jpg"
        className="img-fluid mx-auto mt-3"
         width="200"
        alt="Nature"
         />
       <p className="text-muted mt-3 fw-bold">
      This is your first card with images and styles!
       </p>
      </div>
    </div>
  )
}

export default App