import { useState } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        fontFamily: "Arial",
      }}
    >
      {loggedIn ? (
        <>
          <h1> Welcome to React!</h1>
          <button onClick={() => setLoggedIn(false)}>Logout</button>
        </>
      ) : (
        <>
          <h2>Login</h2>
          <input type="text" placeholder="Username" />
          <br />
          <br />
          <input type="password" placeholder="Password" />
          <br />
          <br />
          <button onClick={() => setLoggedIn(true)}>Login</button>
        </>
      )}
    </div>
  );
}

export default App;