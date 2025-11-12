const inbox = [
  {
    sender: "mariana.souza@empresa.com",
    message: "Oi Igor, poderia revisar o relatório de ontem antes da reunião?"
  },
  {
    sender: "noreply@github.com",
    message: "Novo pull request aberto no repositório 'api-financeira'."
  },
  {
    sender: "felipe.lima@empresa.com",
    message: "Segue o documento atualizado com as métricas de desempenho."
  },
  {
    sender: "luciana.martins@empresa.com",
    message: "Agendei a call com o cliente Alpha para segunda às 11h."
  },
  {
    sender: "newsletter@techdaily.io",
    message: "As 5 principais tendências em IA para 2025."
  },
  {
    sender: "camila.rocha@empresa.com",
    message: "Você pode me enviar a versão final do script SQL?"
  },
  {
    sender: "rafael.silva@empresa.com",
    message: "Reunião de alinhamento movida para as 15h. Confirma presença?"
  }
];


const getEmails = {
  declarations: {
    name: "getEmails",
    description: "retorna todos os emails na caixa de entrada",
  },
  function: () => {
    return inbox;
  }
}

const sendEmail = {
  declarations: {
    name: "sendEmail",
    description: "Envia um email para um contato",
    parameters: {
      type: "OBJECT",
      properties: {
        contact: {
          type: "STRING",
          description: "O email do contato para quem queremos enviar o email",
        },
        message: {
          type: "STRING",
          description: "O conteúdo do email a ser enviado",
        }
      },
      required: ["contact", "message"],
    },
  },
  function: ({ contact, message }) => {
    // Simula o envio do email
    return `Email enviado para ${contact} com a mensagem: "${message}"`;
  }
}

const allDefinitions = [
  getEmails,
  sendEmail,
];

export { allDefinitions };