import React from "react";

const StateSection = () => {
  return (
    <div className="flex justify-around item-center bg-linear-to-r from-purple-900 to-purple-500 text-white my-7 p-10">
      <div>
        <h1 className="text-3xl font-bold">50K</h1>
        <p>Active Users</p>
      </div>
      <div>
        <h1 className="text-3xl font-bold">200+</h1>
        <p>Premium Tools</p>
      </div>
      <div>
        <h1 className="text-3xl font-bold">4.9</h1>
        <p>Rating</p>
      </div>
    </div>
  );
};

export default StateSection;
