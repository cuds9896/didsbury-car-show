import React from "react";

export const Loading: React.FC = () => {
  return (
    <div
      className="animate-pulse bg-gray-300 rounded-lg"
      style={{ width: "403px", height: "227px" }}
    />
  );
};

export default Loading;
