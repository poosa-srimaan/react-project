import React from "react";


export default function NavBar(){
    return (
        <>
          <nav className="navbar navbar-expand-lg bg-body-tertiary sticky-top">
  <div className="container-fluid">
    <a className="navbar-brand" href="/">Srimaan</a>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" href="/">Home</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="/">About</a>
        </li>

        <li className="nav-item">
          <a className="nav-link" href="/">Projects</a>
        </li>

        <li className="nav-item dropdown">
          <button
            className="nav-link dropdown-toggle btn btn-link"
            type="button"
            data-bs-toggle="dropdown"
          >
            Dropdown
          </button>

          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/">Action</a></li>
            <li><a className="dropdown-item" href="/">Another action</a></li>
            <li><hr className="dropdown-divider" /></li>
            <li><a className="dropdown-item" href="/">Something else here</a></li>
          </ul>
        </li>

        {/* <li className="nav-item">
          <span className="nav-link disabled" aria-disabled="true">
            Disabled
          </span>
        </li> */}
      </ul>

      {/* <form className="d-flex">
        <input className="form-control me-2" type="search" placeholder="Search" />
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form> */}
    </div>
  </div>
</nav>

        </>
    );
}