import { Component } from "react";
import "./Todo.css"

interface TaskProps {
    id: number;
    name: string;
    assign: string;
    status: boolean;
    created_at: Date;
}

interface TodoList {
    tasks: TaskProps[];
}

export default class Todo extends Component <object, TodoList> {
    constructor (props: object) {
        super(props);
        this.state = {
            tasks: [
                {id: 1, name: "Thiết kế giao diện", assign: "Nguyễn Văn A", status: false, created_at: new Date()},
                {id: 2, name: "Chỉnh sửa giao diện", assign: "Nguyễn Văn B", status: true, created_at: new Date()}
            ]
        }
    }

    formatDate(date: Date) {
        return `${date.getDate().toString().padStart(2, "0")}/${(date.getMonth() + 1)
            .toString()
            .padStart(2, "0")}/${date.getFullYear()} ${date
            .getHours()
            .toString()
            .padStart(2, "0")}:${date
            .getMinutes()
            .toString()
            .padStart(2, "0")}:${date
            .getSeconds()
            .toString()
            .padStart(2, "0")}`;
    }

    render () {
        return (
            <div>
                <h2>Danh sách công việc</h2>
                <table className="todo-table">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Tên công việc</th>
                            <th>Người thực hiện</th>
                            <th>Trạng thái</th>
                            <th>Thời gian tạo</th>
                            <th>Chức năng</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.tasks.map((task, index) => (
                        <tr key={task.id}>
                            <td>{index + 1}</td>
                            <td>{task.name}</td>
                            <td>{task.assign}</td>
                            <td>
                            {task.status ? (
                                <span className="status success">Hoàn thành</span>
                            ) : (
                                <span className="status danger">Chưa hoàn thành</span>
                            )}
                            </td>
                            <td>{this.formatDate(task.created_at)}</td>
                            <td>
                            <button className="btn edit">Sửa</button>
                            <button className="btn delete">Xóa</button>
                            </td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )
    }
}