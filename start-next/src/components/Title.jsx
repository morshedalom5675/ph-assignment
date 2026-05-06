import React from "react";

const Title = ({ children }) => {
  return (
    <div>
      <h1 className="text-4xl bg-linear-60 from-[#36656B] to-sky-50  p-6 rounded-xl">{children}</h1>
    </div>
  );
};

export default Title;
