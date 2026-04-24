import React, { useState } from 'react';
import Signup from './components/Signup';
import Signin from './components/Signin';
import './App.css';

function App() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="App">
      <div className="container">
        <div className="form-container">
          <div className="toggle-buttons">
            <button className={!isSignup ? 'active' : ''} onClick={() => setIsSignup(false)}>Sign In</button>
            <button className={isSignup ? 'active' : ''} onClick={() => setIsSignup(true)}>Sign Up</button>
          </div>
          {isSignup ? <Signup /> : <Signin />}
        </div>
      </div>
    </div>
  );
}
export default App;