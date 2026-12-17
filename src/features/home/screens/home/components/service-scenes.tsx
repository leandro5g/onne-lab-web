import type { ReactNode } from "react";

import type { ServiceId } from "@/features/home/config/content";

import { CheckIcon, DocumentIcon, PersonIcon } from "./icons";

/** Desenhos de interface dos serviços: exemplos ilustrativos, escondidos do leitor de tela por quem os usa. */
function AppScene() {
  return (
    <div className="phone">
      <b>Seu pedido</b>
      <ol>
        <li className="done"><i><CheckIcon /></i>Recebido</li>
        <li className="done"><i><CheckIcon /></i>Em separação</li>
        <li className="current"><i />Saiu para entrega</li>
        <li><i />Entregue</li>
      </ol>
    </div>
  );
}

const orders = [
  { id: "1042", stage: "Separação", delivery: "hoje", active: true },
  { id: "1041", stage: "Transporte", delivery: "amanhã" },
  { id: "1040", stage: "Transporte", delivery: "amanhã" },
  { id: "1039", stage: "Entregue", delivery: "ontem" },
];

function SystemScene() {
  return (
    <div className="panel">
      <div className="panel-menu">
        <span>Início</span>
        <span className="active">Pedidos</span>
        <span>Estoque</span>
        <span>Financeiro</span>
      </div>
      <table>
        <tbody>
          <tr><th>Pedido</th><th>Etapa</th><th>Entrega</th></tr>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>{order.id}</td>
              <td><em className={order.active ? "active" : undefined}>{order.stage}</em></td>
              <td>{order.delivery}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AssistantScene() {
  return (
    <div className="chat">
      <span className="question">Qual é o prazo para trocar um produto?</span>
      <div className="turn">
        <span className="typing"><i /><i /><i /></span>
        <span className="answer">
          O cliente pode trocar em até 30 dias depois da entrega.
          <small><DocumentIcon />Política de trocas, página 2</small>
        </span>
      </div>
      <span className="reviewed"><CheckIcon />Resposta revisada pela equipe</span>
    </div>
  );
}

function TeamScene() {
  return (
    <div className="crew">
      <div>
        <span><PersonIcon /></span>
        <span><PersonIcon /></span>
        <span><PersonIcon /></span>
        <small>Seu time</small>
      </div>
      <div className="joining">
        <span><PersonIcon /></span>
        <small>ONNE LAB</small>
      </div>
    </div>
  );
}

export const serviceScenes: Record<ServiceId, ReactNode> = {
  app: <AppScene />,
  system: <SystemScene />,
  assistant: <AssistantScene />,
  team: <TeamScene />,
};
