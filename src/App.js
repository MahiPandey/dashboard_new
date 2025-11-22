import React, { useState } from "react";
import HomePage from "./HomePage.jsx";
import DashboardPage from "./DashboardPage.jsx";
import BeautyPage from "./BeautyPage.jsx";

function App() {
  const [page, setPage] = useState("home");

  const goToDashboard = () => setPage("dashboard");
  const goToBeauty = () => setPage("beauty");
  const goBack = () => setPage("dashboard");

  if (page === "home") {
    return <HomePage onGetStarted={goToDashboard} />;
  }

  if (page === "dashboard") {
    return (
      <DashboardPage
        onMarketSelect={(market) => {
          if (market === "beauty") goToBeauty();
        }}
      />
    );
  }

  if (page === "beauty") {
    return <BeautyPage onBack={goBack} />;
  }

  return null;
}

export default App;
