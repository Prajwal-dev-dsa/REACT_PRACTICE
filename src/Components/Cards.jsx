import React from "react";
import Card from "./Card";

function Cards({ users, handleFormRemove }) {
  return (
    <div className="w-full h-96 flex justify-center items-center gap-5 flex-wrap overflow-auto max-h-96 p-5">
      {users.map((item, idx) => {
        return (
          <Card
            handleFormRemove={handleFormRemove}
            idx={idx}
            user={item}
            key={idx}
          />
        );
      })}
    </div>
  );
}

export default Cards;
