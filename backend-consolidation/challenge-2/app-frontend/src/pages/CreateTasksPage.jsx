import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm.jsx";
import Navbar from "../components/Navbar.jsx";

const CreateTaskPage = () => {
  const navigate = useNavigate();
  async function createTask(newTaskData) {
    try {
      const response = await fetch("/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...newTaskData,
          userId: 1
        }),
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const data = await response.json();
      if (data.redirectUrl) {
        setTimeout(() => {
          navigate(data.redirectUrl);
        },1500);
      }
      console.log(data);
      return data;
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <Navbar />
      <TaskForm onCreateTask={createTask} />
    </>
  );
};

export default CreateTaskPage;
