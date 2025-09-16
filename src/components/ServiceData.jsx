import React from "react";

const ServiceData = ({ subscription, usage }) => {
  return (
    <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "8px" }}>
      <h2>Seu Plano: {subscription}</h2>
      <p>Consumo Atual: {usage}</p>
    </div>
  );
};

export default ServiceData;
    