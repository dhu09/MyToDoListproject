// هون حددنا مكون لكل مهمة على حدا
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import ModeEditIcon from "@mui/icons-material/ModeEdit";
import { useContext, useState } from "react";
import { TodosContext } from "../contexts/TodosContext";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
export default function ToDo({ todo, handleCheck }) {
  const { todos, setTodos } = useContext(TodosContext);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({ title: todo.title, details: todo.body });
  // DELETE FUNCTION
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  //--DELETE FUNCTION--

  //HANDLE CLOSE FUNCTION
  function handleDeleteDialogClose() {
    // يعني هون مشان لما نضغط على اي مكان يروح الdialog
    setShowDeleteDialog(false);
  }
  //--HANDLE CLOSE FUNCTION--

  //ID CHECKED FUNCTION
  function handleCheckClick() {
    // هون عرفنا متغير جديد وعملنا ماب للمصفوفة الاولية
    const updatedTodos = todos.map((t) => {
      // نبحث شرط اذا بالمصفوفة الجديدة لقينا الId الي بدنا ياه
      if (t.id == todo.id) // رح نسند للمتغير isComplete قيمه true
      {
        //يعني هون بعد ماصارت True حولها ل false ,العكس
        return { ...t, isCompleted: !t.isCompleted };
      }
      // رجعلي الكائن t
      return t;
    });
    setTodos(updatedTodos);
     localStorage.setItem("todos",JSON.stringify(updatedTodos));
  }
  //--ID CHECKED FUNCTION--
  //DELETE CONFIRMATION
  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t) => {
      //بترجع كل العناصر الا العنصر الي فيه الid الحالي
      if (t.id == todo.id) {
        return false;
      } else {
        return true;
      }
    });
    setTodos(updatedTodos);
     localStorage.setItem("todos",JSON.stringify(updatedTodos));
  }
  //--DELETE CONFIRMATION--

  //TASK UPDATE
  function handleUpdateDialogClose() {
    // يعني هون مشان لما نضغط على اي مكان يروح الdialog
    setShowUpdateDialog(false);
  }
  // --TASK UPDATE--

  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }

  // UPDATE CONFIRMATION
  function handleUpdateConfirm() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        return { ...t, title: updatedTodo.title, body: updatedTodo.details };
      } else {
        return t;
      }
    });
    setTodos(updatedTodos);
    setShowUpdateDialog(false);
     localStorage.setItem("todos",JSON.stringify(updatedTodos));
  }
  // UPDATE CONFIRMATION

  return (
    <>
      {/* DELETE MODAL */}
      <Dialog
        onClose={handleDeleteDialogClose}
        open={showDeleteDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
        style={{ direction: "ltr" }}
      >
        <DialogTitle id="alert-dialog-title" style={{ color: "black" }}>
          Are you sure you want to delete the task?
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            Note:You can't retrieve the task after deleting it
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleDeleteConfirm}>
            Yes
          </Button>
          <Button onClick={handleDeleteDialogClose}>close</Button>
        </DialogActions>
      </Dialog>
      {/* --DELETE MODAL-- */}

      {/* UPDATE MODAL */}
      <Dialog
        onClose={handleUpdateDialogClose}
        open={showUpdateDialog}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
        style={{ direction: "ltr" }}
      >
        <DialogTitle id="alert-dialog-title" style={{ color: "black" }}>
          update the task
        </DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="email"
            label="task's title:"
            fullWidth
            variant="standard"
            value={updatedTodo.title}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, title: e.target.value });
            }}
          />

          <TextField
            autoFocus
            required
            margin="dense"
            id="details"
            name="email"
            label="details:"
            fullWidth
            variant="standard"
            value={updatedTodo.details}
            onChange={(e) => {
              setUpdatedTodo({ ...updatedTodo, details: e.target.value });
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleUpdateConfirm}>
            update
          </Button>
          <Button onClick={handleUpdateDialogClose}>close</Button>
        </DialogActions>
      </Dialog>
      {/* --UPDATE MODAL-- */}

      <Card sx={{ minWidth: 275, background: "#75a4f0", color: "white", marginTop: "10px" }} className="task">
        <CardContent>
          {/* هون مشان نقسم المحتوى لاسم المهمة و الايقونات */}
          <Grid container spacing={2}>
            {/* اسم المهمة رح ياخذ 8 اعمدة */}
            <Grid size={8}>
              {/* هون استخدمنا اتربيوت الvariant عشان نحدد حجم العنوان */}
              {/* واستخدمنا textAlign عشان تكون الكتابة من اقصى اليسار مو من النص */}
              <Typography variant="h4" style={{ textAlign: "left",textDecoration:todo.isCompleted?"line-through":"none" }}>
                {todo.title}
              </Typography>

              <Typography variant="h6" style={{ textAlign: "left" }}>
                {todo.body}
              </Typography>
            </Grid>

            {/* الايقونات رح تاخذ 4 اعمدة */}
            {/* وهون حولنا الgrid ل flex بطريقة الmaterial ui عشان نتحكم بالمسافات بين الايقونات */}
            <Grid size={4} display="flex" justifyContent="space-around" alignItems="center">
              {/* DELETE BUTTON */}
              <IconButton
                className="iconButton"
                aria-label="delete"
                style={{ color: "#bd0b0b", background: "white", border: "solid #bd0b0b 3px" }}
                onClick={handleDeleteClick}
              >
                <DeleteIcon />
              </IconButton>
              {/* --DELETE BUTTON-- */}
              {/* CHECK Icon Button */}
              <IconButton
                onClick={() => {
                  handleCheckClick(todo.id);
                }}
                className="iconButton"
                aria-label="delete"
                style={{
                  color: todo.isCompleted ? "white" : "#0cbe30",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #0cbe30 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* //CHECK Icon Button */}

              {/* UPDATE BUTTON */}
              <IconButton
                onClick={handleUpdateClick}
                className="iconButton"
                aria-label="delete"
                style={{ color: "#a906ac", background: "white", border: "solid #a906ac 3px" }}
              >
                {/* --UPDATE BUTTON-- */}
                <ModeEditIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
