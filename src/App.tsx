import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Home from "./components/home";
import TasksNotesPage from "./components/TasksNotesPage";
import ExpensesPage from "./components/ExpensesPage";
import SettingsPage from "./components/SettingsPage";
import Sidebar from "./components/Sidebar";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Sidebar />
        <div className="ml-20">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/tasks" element={<TasksNotesPage />} />
              <Route path="/expenses" element={<ExpensesPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </AnimatePresence>
        </div>
      </>
    </Suspense>
  );
}

export default App;