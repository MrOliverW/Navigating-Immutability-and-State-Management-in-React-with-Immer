import React from 'react'
import ReactDOM from 'react-dom/client'
import ShoppingListWithImmer from './ShoppingListWithImmer.jsx'
import './style.css' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ShoppingListWithImmer />
  </React.StrictMode>,
)