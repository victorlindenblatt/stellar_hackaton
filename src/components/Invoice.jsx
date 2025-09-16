
import React from "react";

const invoiceData = {
  cliente: "João da Silva",
  contrato: "123456",
  periodo: "Agosto 2025",
  vencimento: "20/09/2025",
  valor: "R$ 420,00",
  status: "Em aberto",
  detalhes: [
    { descricao: "Energia Solar", kwh: 250, preco: "R$ 150,00" },
    { descricao: "Energia Eólica", kwh: 180, preco: "R$ 120,00" },
    { descricao: "Taxa de Conexão", kwh: "-", preco: "R$ 50,00" },
    { descricao: "Impostos", kwh: "-", preco: "R$ 100,00" },
  ],
};

export default function Invoice() {
  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-md space-y-6">
      {/* Header da fatura */}
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <h2 className="text-2xl font-bold text-green-600">
            Fatura de Energia
          </h2>
          <p className="text-gray-500">{invoiceData.periodo}</p>
        </div>
        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${
            invoiceData.status === "Pago"
              ? "bg-green-100 text-green-600"
              : "bg-red-100 text-red-600"
          }`}
        >
          {invoiceData.status}
        </span>
      </div>

      {/* Dados do cliente */}
      <div className="grid grid-cols-2 gap-4 text-sm">
        <p>
          <span className="font-semibold">Cliente:</span>{" "}
          {invoiceData.cliente}
        </p>
        <p>
          <span className="font-semibold">Contrato:</span>{" "}
          {invoiceData.contrato}
        </p>
        <p>
          <span className="font-semibold">Vencimento:</span>{" "}
          {invoiceData.vencimento}
        </p>
        <p>
          <span className="font-semibold">Valor Total:</span>{" "}
          {invoiceData.valor}
        </p>
      </div>

      {/* Detalhes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Detalhamento
        </h3>
        <table className="w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-2 text-left">Descrição</th>
              <th className="p-2 text-center">kWh</th>
              <th className="p-2 text-right">Preço</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.detalhes.map((item, i) => (
              <tr key={i} className="border-t">
                <td className="p-2">{item.descricao}</td>
                <td className="p-2 text-center">{item.kwh}</td>
                <td className="p-2 text-right">{item.preco}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Botão de pagamento */}
      <div className="flex justify-end">
        <button className="px-6 py-2 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition">
          Pagar Agora
        </button>
      </div>
    </div>
  );
}
  