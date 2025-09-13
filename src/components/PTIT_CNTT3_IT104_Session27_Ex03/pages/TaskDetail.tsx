import { useParams, useNavigate } from "react-router-dom";
import { tasks } from "./TaskList";

const TaskDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const task = tasks.find((t) => t.id === Number(id));

    if (!task) {
        return (
            <div style={{ padding: "20px" }}>
                <h1>Công việc không tồn tại.</h1>
                <button onClick={() => navigate(-1)}>⬅ Quay lại</button>
            </div>
        );
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>{task.title}</h1>
            <p><b>Mô tả:</b> {task.description}</p>
            <p><b>Chi tiết:</b> {task.detail}</p>
            <br />
            <button onClick={() => navigate(-1)}>⬅ Quay lại</button>
        </div>
    );
};

export default TaskDetail;
