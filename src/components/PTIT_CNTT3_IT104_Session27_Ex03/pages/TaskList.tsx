import { Link } from "react-router-dom";

export type Task = {
  id: number;
  title: string;
  description: string;
  detail: string;
};

export const tasks: Task[] = [
  {
    id: 1,
    title: "Học React Router",
    description: "Tìm hiểu về điều hướng trong React.",
    detail:
      "Trong công việc này, bạn sẽ học cách sử dụng React Router để tạo nhiều trang, quản lý URL động và điều hướng giữa các trang trong ứng dụng React.",
  },
  {
    id: 2,
    title: "Làm bài tập TypeScript",
    description: "Ôn tập cú pháp và typing trong TS.",
    detail:
      "Hoàn thành các bài tập TypeScript để hiểu rõ hơn về kiểu dữ liệu, interface, generic, và cách áp dụng trong các project thực tế.",
  },
  {
    id: 3,
    title: "Xây dựng Todo App",
    description: "Ứng dụng quản lý công việc cơ bản.",
    detail:
      "Tạo một ứng dụng Todo với React, bao gồm chức năng thêm, sửa, xóa và đánh dấu công việc hoàn thành.",
  },
];

const TaskList = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách công việc</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
