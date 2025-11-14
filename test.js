// fetch("https://jsonplaceholder.typicode.com/todos")
//   .then((res) => res.json())
//   .then((data) => console.log(data));

// console.log("quan");

async function getTodos(){
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const data = res.json();
    console.log(data);

    return data;
}

const todos = getTodos();
console.log(todos);

