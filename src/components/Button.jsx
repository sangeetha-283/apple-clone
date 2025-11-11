import React from "react";

const Button = ({ label, type = "primary" }) => {
  const styles =
    type === "primary"
      ? "bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full"
      : "border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-6 py-2 rounded-full";

  return <button className={styles}>{label}</button>;
};

export default Button;