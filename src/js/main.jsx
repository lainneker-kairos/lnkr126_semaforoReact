
import React from 'react'
import ReactDOM from 'react-dom/client'
import Home from './components/Home.jsx'

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>,
)

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

