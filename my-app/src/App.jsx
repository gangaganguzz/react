
import "./App.css";

function App() {
  let students = [
    { name: "Ganga", location: "Kallambalam", age: "21" },
    { name: "Abhiraj", location: "Kattakada", age: "24" },
    { name: "Mahadevan", location: "East Fort", age: "22" }
  ];

  let colors = ["bg-primary", "bg-success", "bg-warning"];

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Student Details</h2>

      {students.length === 0 ? (

        <h4 className="text-center text-danger">
          No Result Found
        </h4>

      ) : (

        <div className="row">

          {students.map((item, index) => {
            return (
              <div className="col-md-4 mb-4" key={index}>

                <div className={`card shadow h-100 ${colors[index]}`}>

                  <div className={`card-body text-center ${index === 2 ? "text-dark" : "text-white"}`}>

                    <h4 className="card-title">{item.name}</h4>

                    <p className="card-text">
                      <strong>Location:</strong> {item.location}
                    </p>

                    <p className="card-text">
                      <strong>Age:</strong> {item.age}
                    </p>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      )}

    </div>
  );
}

export default App;
