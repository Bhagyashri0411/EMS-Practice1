import React from "react";

const TaskList = () => {
  return (
    <>
      <div
        id="taskList"
        className="flex items-center justify-start gap-5 flex-nowrap h-[55%] w-full  mt-10 py-5 mt-10 overflow-x-auto "
      >
        <div className="flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <h3 className="bg-red-600 px-3 py-1 rounded text-sm ">High</h3>
            <h4 className="text-sm">20 Feb 2024</h4>
          </div>
          <h2 className="mt-5 text-xl font-semibold">Make a youtube</h2>
          <p className="text-sm mt-2">
            Welcome to another video in our MERN Stack Full Course series! In
            this React project tutorial, we'll build a fully functional website
            UI and use localStorage for data persistence.
          </p>
        </div>
        <div className="flex-shrink-0 h-full w-[300px] bg-green-400 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <h3 className="bg-red-600 px-3 py-1 rounded text-sm ">High</h3>
            <h4 className="text-sm">20 Feb 2024</h4>
          </div>
          <h2 className="mt-5 text-xl font-semibold">Make a youtube</h2>
          <p className="text-sm mt-2">
            Welcome to another video in our MERN Stack Full Course series! In
            this React project tutorial, we'll build a fully functional website
            UI and use localStorage for data persistence.
          </p>
        </div>
        <div className="flex-shrink-0 h-full w-[300px] bg-blue-400 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <h3 className="bg-red-600 px-3 py-1 rounded text-sm ">High</h3>
            <h4 className="text-sm">20 Feb 2024</h4>
          </div>
          <h2 className="mt-5 text-xl font-semibold">Make a youtube</h2>
          <p className="text-sm mt-2">
            Welcome to another video in our MERN Stack Full Course series! In
            this React project tutorial, we'll build a fully functional website
            UI and use localStorage for data persistence.
          </p>
        </div>
        <div className="flex-shrink-0 h-full w-[300px] bg-yellow-400 rounded-xl p-5">
          <div className="flex justify-between items-center">
            <h3 className="bg-red-600 px-3 py-1 rounded text-sm ">High</h3>
            <h4 className="text-sm">20 Feb 2024</h4>
          </div>
          <h2 className="mt-5 text-xl font-semibold">Make a youtube</h2>
          <p className="text-sm mt-2">
            Welcome to another video in our MERN Stack Full Course series! In
            this React project tutorial, we'll build a fully functional website
            UI and use localStorage for data persistence.
          </p>
        </div>
      </div>
    </>
  );
};

export default TaskList;
