import {NextResponse} from 'next/server';

let todos = [
    {id:1, task: "Learn Next.js", completed: false},
];

// The READ Operation (GET)
// This logic runs when someone "asks" to see the list of todos
export async function GET() {
    return NextResponse.json(todos);
}

//The CREATE Operation (POST)
// This logic runs when someone "sends" a new task to save
export async function POST(request) {
    const body = await request.json();

    const newTask = {
        id: Date.now(),
        task: body.task,
        completed: false,
    }
    todos.push(newTask);
    return NextResponse.json(newTask);
}

//The DELETE Operation (DELETE)
export async function DELETE(request) {
    const {searchParams} = new URL(request.url);
    const id = searchParams.get('id');

    //keep everything EXCEPT the one we want to delete
    todos = todos.filter((todo) => todo.id !== parseInt(id));
    return NextResponse.json({message: "Task deleted"});
}