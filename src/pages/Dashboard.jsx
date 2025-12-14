export default function Dashboard() {
  const username = localStorage.getItem("username");

  return (
    <div className="container">
      <h2>Welcome to Dashboard 🎉</h2>

      <button
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}
