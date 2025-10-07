// Filename: App.js
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './App.css';


// =========================
// // 1️⃣ Simple Heading Component
// // =========================
// function App() {
//   const headingStyle = {
//     color: 'green',
//     textAlign: 'center',
//     marginTop: '20px',
//   };

//   return <h1 style={headingStyle}>Welcome To GeeksforGeeks!</h1>;
// }

// // =========================
// // 2️⃣ Favorite Fruits Component
// // =========================
// function App1() {
//   const headingStyle1 = {
//     color: 'blue',
//     textAlign: 'center',
//     marginTop: '20px',
//   };

//   const myElement = (
//     <ul>
//       <li>Apples</li>
//       <li>Bananas</li>
//       <li>Cherries</li>
//     </ul>
//   );

//   return (
//     <div style={{ textAlign: 'center', marginTop: '20px' }}>
//       <h2 style={headingStyle1}>My Favorite Fruits</h2>
//       {myElement}
//     </div>
//   );
// }

// // =========================
// // 3️⃣ Profile Image Component
// // =========================
// function Profile() {
//   return (
//     <div style={{ textAlign: 'center', marginTop: '20px' }}>
//       <img
//         src="https://i.imgur.com/MK3eW3Am.jpg"
//         alt="Katherine Johnson"
//         style={{ width: '200px', borderRadius: '50%' }}
//       />
//       <p>Katherine Johnson</p>
//     </div>
//   );
// }

// =========================
// 4️⃣ Bootstrap Navbar Component
// =========================
function BootStrap() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="#">
           <img className='w-25'
        src="/img/logo.png"
        alt="Saree Logo"
        
       />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link text-uppercase active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-uppercase" href="#">About</a>
            </li>
            <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle text-uppercase" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Product List
          </a>
          <ul class="dropdown-menu ">
            <li><a class="dropdown-item bg-info" href="#">Women</a></li>
            <li><a class="dropdown-item bg-success" href="#">Kids</a></li>
          </ul>
        </li>
            <li className="nav-item">
              <a className="nav-link text-uppercase disabled" aria-disabled="true">FAQ</a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
        </div>
      </div>
    </nav>
  );
}

// =========================
// 5️⃣ Main App Component
// =========================
function MainApp() {
  return (
    <div>
      <BootStrap />
      {/* <App />
      <App1 />
      <Profile /> */}
    </div>
  );
}

export default MainApp;
