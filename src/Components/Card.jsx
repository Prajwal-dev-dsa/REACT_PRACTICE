import React from "react";

function Card({ user, handleFormRemove, idx }) {
  return (
    <>
      <div className="w-42 h-50 rounded-lg flex flex-col items-center p-2 bg-zinc-100">
        <div className="image w-[2.5vw] h-[2.5vw] rounded-full bg-zinc-200 overflow-hidden">
          <img className="w-full h-full object-cover" src={user.image} alt="" />
        </div>
        <h1 className="mt-1 text-xl font-semibold">{user.name}</h1>
        <h4 className="opacity-60 mt-1 text-xs font-semibold">{user.email}</h4>
        <p className="mt-1 text-center text-xs font-semibold tracking-tight">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut ad earum
          eveniet?
        </p>
        <button
          onClick={() => handleFormRemove(idx)}
          className="px-3 py-1 bg-red-600 text-xs cursor-pointer rounded-md font-semibold text-white mt-4"
        >
          remove it
        </button>
      </div>
    </>
  );
}

export default Card;
