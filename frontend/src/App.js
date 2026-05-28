import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import AppLayout from "./components/AppLayout";
import Welcome from "./pages/Welcome";
import LessonMap from "./pages/LessonMap";
import Lesson from "./pages/Lesson";
import Tour from "./pages/Tour";
import Glossary from "./pages/Glossary";

function App() {
  return (
    <div className="App">
      <AppProvider>
        <BrowserRouter>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Welcome />} />
              <Route path="/lessons" element={<LessonMap />} />
              <Route path="/lesson/:id" element={<Lesson />} />
              <Route path="/tour" element={<Tour />} />
              <Route path="/glossary" element={<Glossary />} />
            </Routes>
          </AppLayout>
        </BrowserRouter>
      </AppProvider>
    </div>
  );
}

export default App;
