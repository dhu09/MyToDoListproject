import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import ToDo from "./components/ToDo";
import ToDoList from "./components/ToDoList";
import { v4 as uuidv4 } from "uuid";

// هون مشان نوحد الخطوط والالوان
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { TodosContext } from "./contexts/TodosContext";
const theme = createTheme({
  typography: {
    fontFamily: ["A"],
  },
  palette:
  {
    primary:{
    main:"#595f62" 
    }
  }
});

const initialTodos = [
  {
    // هون استخدمنا مكتبة uuid عشان تعطينا ids مختلفين وجاهزين احسن مانضل نضيفهم يدويا
    id: uuidv4(),
    title: "reading a book",
    body: "the details of the 1st task",
    isCompleted: false,
  },
  {
    // هون استخدمنا مكتبة uuid عشان تعطينا ids مختلفين وجاهزين احسن مانضل نضيفهم يدويا
    id: uuidv4(),
    title: "dai;y workout",
    body: "the details of the 2nd task",
    isCompleted: false,
  },
  {
    // هون استخدمنا مكتبة uuid عشان تعطينا ids مختلفين وجاهزين احسن مانضل نضيفهم يدويا
    id: uuidv4(),
    title: "completing the project",
    body: "the details of the 3rd task",
    isCompleted: false,
  },
];
function App() {
  const [todos, setTodos] = useState(initialTodos);
  return (
    // استخدمنا themeProvider غلفنا فيه كل المكونات مشان يكونو متوحدين
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
         display: "flex",
    justifyContent: "center",
    alignItems: "flex-start", // تغييره من center إلى flex-start لتبدأ العناصر من الأعلى
    backgroundColor: "#a0bcf4",
    minHeight: "100vh",       // تغييره من height إلى minHeight ليتمدد للأسفل بحرية
    paddingTop: "40px",       // إضافة مسافة جمالية من الأعلى
    paddingBottom: "40px",    // إضافة مسافة جمالية من الأسفل عند زيادة المهام
    direction: "ltr"
        }}
      >
        <TodosContext.Provider value={{todos:todos,setTodos:setTodos}}>
          <ToDoList />
        </TodosContext.Provider>

      </div>
    </ThemeProvider>
  );
}

export default App;
