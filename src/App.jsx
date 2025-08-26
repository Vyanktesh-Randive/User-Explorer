import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getUserData();
  }, []);

  async function getUserData() {
    try {
      setLoading(true);
      setError(null);
      const url = "https://jsonplaceholder.typicode.com/users";
      let response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      let data = await response.json();
      setUsersData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9fafc",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#333",
        }}
      >
        User Explorer
      </h1>

      {loading ? (
        <div style={{ textAlign: "center", fontSize: "20px" }}>Loading...</div>
      ) : error ? (
        <p style={{ color: "red", textAlign: "center" }}>Error: {error}</p>
      ) : (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px",
          }}
        >
          {usersData.map((user) => (
            <div
              key={user.id}
              style={{
                border: "1px solid #090808ff",
                borderRadius: "12px",
                padding: "30px",
                width: "200px",
                backgroundColor: "#fff",
              }}
            >
              <h3 style={{ marginBottom: "10px", color: "#007bff" }}>
                {user.name}
              </h3>
              <p style={{ margin: "5px 0", color: "#555" }}>
                <strong>Email:</strong> {user.email}
              </p>
              <p style={{ margin: "5px 0", color: "#555" }}>
                <strong>Company:</strong> {user.company.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
