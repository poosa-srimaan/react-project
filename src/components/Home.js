import React from "react";

function Home() {
  return (
    <>
    <div className="container" style = {{padding:"0", margin:"0",minHeight: "70vh",minWidth : "100%" , backgroundImage: "url(https://static.vecteezy.com/system/resources/previews/015/132/071/large_2x/abstract-the-cyan-background-for-design-hd-wallpaper-free-vector-free-photo.jpg)"}}>
        <h1 className="d-flex justify-content-center align-items-center ">Hi i am srimaan</h1>
        <h2 className="d-flex justify-content-center align-items-center mt-5">A data science student</h2>
    </div>
    <div className="container mt-5" >

      {/* Intro Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">Hi, I'm a Student 👋</h1>
        <p className="text-muted fs-5">
          Aspiring Developer | Learning React & Web Development
        </p>
      </div>

      {/* Education Section */}
      <div className="mb-5">
        <h2 className="mb-4 border-bottom pb-2">🎓 Education</h2>

        <div className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">B.Tech – Data Science</h5>
            <h6 className="card-subtitle mb-2 text-muted">
              ACE Engineering College
            </h6>
            <p className="card-text">
              <strong>Year:</strong> 2024 – Present <br />
              <strong>Status:</strong> First Year Student
            </p>
          </div>
        </div>

        <div className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Intermediate (12th)</h5>
            <h6 className="card-subtitle mb-2 text-muted">
              Board of Intermediate Education
            </h6>
            <p className="card-text">
              <strong>Year:</strong> 2022 – 2024
            </p>
          </div>
        </div>

        <div className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">SSC (10th)</h5>
            <h6 className="card-subtitle mb-2 text-muted">
              Board of Secondary Education
            </h6>
            <p className="card-text">
              <strong>Year:</strong> 2022
            </p>
          </div>
        </div>
      </div>

    </div>
    </>
  );
}

export default Home;
