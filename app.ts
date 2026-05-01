import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

interface TodoItem
{
    id: number;
    title: string;
    isDone: boolean;
}

@Component(
{
    selector: "app-root",
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: "./index.html",
    styleUrls: ["./style.css"]
})
export class AppComponent
{
    public newTaskText: string = "";

    public tasks: TodoItem[] =
    [
        {
            id: 1,
            title: "Задача 1",
            isDone: true
        },
        {
            id: 2,
            title: "Задача 2",
            isDone: false
        },
        {
            id: 3,
            title: "Задача 3",
            isDone: false
        }
    ];

    private nextId: number = 4;

    public addTask(): void
    {
        let title: string = this.newTaskText.trim();

        if (title === "")
        {
            return;
        }

        let task: TodoItem =
        {
            id: this.nextId,
            title: title,
            isDone: false
        };

        this.tasks.push(task);
        this.nextId++;
        this.newTaskText = "";
    }

    public removeTask(task: TodoItem): void
    {
        let index: number = this.tasks.indexOf(task);

        if (index !== -1)
        {
            this.tasks.splice(index, 1);
        }
    }

    public changeTaskStatus(task: TodoItem): void
    {
        task.isDone = !task.isDone;
    }

    public getCompletedCount(): number
    {
        return this.tasks.filter((task: TodoItem) => task.isDone).length;
    }

    public getActiveCount(): number
    {
        return this.tasks.filter((task: TodoItem) => !task.isDone).length;
    }

    public getTaskClasses(task: TodoItem): Record<string, boolean>
    {
        return {
            "task-item_done": task.isDone,
            "task-item_active": !task.isDone
        };
    }

    public getCheckboxClasses(task: TodoItem): Record<string, boolean>
    {
        return {
            "checkbox_done": task.isDone
        };
    }

    public getTaskTextClasses(task: TodoItem): Record<string, boolean>
    {
        return {
            "task-text_done": task.isDone
        };
    }

    public getTaskStyles(task: TodoItem): Record<string, string>
    {
        return {
            opacity: task.isDone ? "0.6" : "1"
        };
    }

    public trackTask(index: number, task: TodoItem): number
    {
        return task.id;
    }
}