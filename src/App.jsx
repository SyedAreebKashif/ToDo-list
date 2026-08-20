import React, { useState } from "react";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const submitHandler = (e) => {
    setTodos([...todos, { todo }]);
    setTodo("");
    e.preventDefault();
  };
  const deleteHandler = (idx) => {
    let copyTask = [...todos];
    copyTask.splice(idx, 1);
    setTodos(copyTask);
  };

  return (
    <div className="min-h-screen w-full bg-linear-to-br from-purple-900 via-blue-800 to-black flex justify-center items-center">
      <div className="w-[90%] max-w-lg min-h-100 bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl p-6 rounded-lg">
        <h1 className="text-2xl lg:text-3xl text-center mt-2 font-bold">
          My ToDo Application
        </h1>
        <div className="mt-10 flex justify-center">
          <form
            className="flex flex-col sm:flex-row gap-2 w-full justify-center"
            onSubmit={(e) => {
              submitHandler(e);
            }}
          >
            <input
              type="text"
              placeholder="Enter Todo"
              className="border border-gray-500 rounded px-3 py-2 w-full sm:w-auto"
              value={todo}
              onChange={(e) => {
                setTodo(e.target.value);
              }}
            />
            <button className="bg-amber-100 font-bold rounded px-4 py-2">
              Enter ToDo
            </button>
          </form>
        </div>
        <div className=" mt-8 w-full">
          {todos.map((e, idx) => (
            <li
              key={idx}
              className="flex justify-between items-center gap-3 bg-amber-100 p-3 mb-3 rounded"
            >
              <div>
                <ul>
                  <h3 className="wrap-break-word">{e.todo}</h3>
                </ul>
              </div>

              <button
                className="bg-red-600 text-white rounded px-3 py-1 shrink-0"
                onClick={() => {
                  deleteHandler(idx);
                }}
              >
                Delete ToDo
              </button>
            </li>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
