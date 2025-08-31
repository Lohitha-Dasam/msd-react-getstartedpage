import React from "react";
import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <h1>Personal AI Finance Advisor</h1>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#">Learn More</a></li>
          <li><a href="#">Login</a></li>
        </ul>
      </nav>

      <main>
        <div className="info-box">
          <h2>Welcome to Your Personal Finance AI Advisor</h2>
          <p>
            Our AI-powered system helps you understand and manage your finances
            with ease. By analyzing your income, spending patterns, and goals,
            we create a personalized financial plan to help you save more, spend
            wisely, and invest smartly.
          </p>

          <p>
            To get started, tell us your total monthly salary. Our AI will use
            this to recommend budget allocations for needs, wants, and savings
            according to globally recognized personal finance strategies.
          </p>

          <form>
            <label htmlFor="salary">Enter Your Total Monthly Salary (in ₹)</label>
            <input
              type="number"
              id="salary"
              name="salary"
              placeholder="e.g., 50000"
              required
            />
            <button type="submit">Continue</button>
          </form>
        </div>
      </main>
    </>
  );
}

export default App;
