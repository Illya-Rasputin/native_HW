export interface Task{
    readonly id: number;
    title: string;
    date: string;
    priority: number;
    isDone: boolean;
}