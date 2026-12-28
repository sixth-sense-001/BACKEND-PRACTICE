import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import TasksPage from "./pages/TasksPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import CreateTaskPage from "./pages/CreateTasksPage.jsx";
import EditTaskPage from "./pages/EditTaskPage.jsx";

const App = () => {
  return (
    <Routes>
      <Route index element={<WelcomePage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/tasks/new" element={<CreateTaskPage />} />
      <Route path="/task/:id/edit" element={<EditTaskPage />}/>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default App;
