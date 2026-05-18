import * as React from "react";

import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
// الtypography زيه زي الh1,h2,.. بس بالmaterial UI
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import ToDo from "./ToDo";
import ButtonGroup from "@mui/material/ButtonGroup";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import AddIcon from "@mui/icons-material/Add";
import { color } from "@mui/system";
import { useContext,useState,useEffect } from "react";

import { TodosContext } from "../contexts/TodosContext";
import { v4 as uuidv4 } from "uuid";


export default function ToDoList() {
  const {todos,setTodos}=useContext(TodosContext);

  const [titleInput, setTitleInput] = useState("");
  const [displayTodosTypes,setDisplayTodosTypes]=useState("all");
 
  const completedTodos=todos.filter((t)=>{
    return t.isCompleted;
  });

  const notCompletedTodos=todos.filter((t)=>{
    return !t.isCompleted;
  })


  let todosToBeRendered=todos;

  if(displayTodosTypes=="completed")
{
  todosToBeRendered=completedTodos;
}
else if(displayTodosTypes=="not-completed")
{
  todosToBeRendered=notCompletedTodos;
}
else{
  todosToBeRendered=todos;
}
// ✅ 3. الـ JSX محمي دائماً
  const todosJSX = (Array.isArray(todosToBeRendered) ? todosToBeRendered : []).map((t) => {
    return <ToDo key={t.id} todo={t} />;
  });
  // FILTERATION ARRAYS
  //يعني هون مشان نصنف المهام بدال مانعمل مصفوفة لكل تصنيف سواء منجز او غير منجز عملنا متغيرات

  
  

//  دالة الuseEffcet بتاخد براميترين: الاول الدالة الي فيها اللوجيك والثاني مصفوفة الdependencies بس هي اختيارية
// بس مصفوفة الDependencies هي الي بتحدد متى سوف يتم تنفيذ الuseEffect
//وهون بما انو عم نستهدف بس اول مرة يصير فيها load معناتو رح نخلي الParameters array فاضية
  // ✅ 2. جلب البيانات من LocalStorage عند أول رندر فقط وبأمان
  useEffect(() => {
    const storageTodos = JSON.parse(localStorage.getItem("todos"));
    if (storageTodos) {
      setTodos(storageTodos);
    } else {
      setTodos([]); // إذا لم يوجد بيانات، اجعلها مصفوفة فارغة
    }
  }, []); // مصفوفة فارغة لضمان عدم حدوث Loop

  function changeDisplayType(e){
   setDisplayTodosTypes(e.target.value)
  }

// ADDING A NEW TASK
// ✅ 4. دالة الإضافة الصحيحة
  function handleAddClick() {
    if (titleInput.trim() === "") return;

    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      body: "",
      isCompleted: false,
    };

    // تحديث المصفوفة بشكل صحيح
    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);
    
    // حفظ في الـ LocalStorage
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
    
    setTitleInput("");
  }



return (
  // هون حددنا المكون الاساسي المضغوط بنص الصفحة عن طريق material UI container
  <Container maxWidth="sm">
    <Card sx={{ minWidth: 275 }}>
      <CardContent>
        {/* هون استخدمنا اتربيوت الvariant عشان نحدد حجم العنوان */}
        <Typography variant="h2" gutterBottom sx={{ color: "text.secondary", fontWeight: "bold" }}>
          My To Do List
        </Typography>

        {/* هون حطينا الخط الفاصل الي تحت العنوان */}
        <Divider />

        {/* هون حطينا الازرار الثلاثة الي بنفلتر منها المهام */}
        <ButtonGroup variant="contained" aria-label="Basic button group" value={displayTodosTypes}  style={{ marginTop: "10px" }}>
          <Button value="completed" onClick={changeDisplayType}>Done</Button>
          <Button value="all" onClick={changeDisplayType}>All</Button>
          <Button value="not-completed" onClick={changeDisplayType}>Not Done</Button>
        </ButtonGroup>
        {/* ALL TODOS  */}
        {todosJSX}
        {/* //ALL TODOS  */}

        {/* INPUT+ADD BUTTON */}
        <Grid container style={{ marginTop: "15px" }} spacing={2}>
          <Grid size={8} display="flex" justifyContent="space-around" alignItems="center">
            <TextField
              id="outlined-basic"
              label="title"
              variant="outlined"
              value={titleInput}
              onChange={(e) => {
                setTitleInput(e.target.value);
              }}
              style={{ width: "100%" }}
            />
          </Grid>

          <Grid size={4} display="flex" justifyContent="space-around" alignItems="center">
            <Button
              style={{ width: "100%", height: "100%" }}
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                handleAddClick();
              }}
              disabled={titleInput.length==0}
            >
              Add
            </Button>
          </Grid>
        </Grid>

        {/* //INPUT+ADD BUTTON */}
      </CardContent>
    </Card>
  </Container>
);

}


