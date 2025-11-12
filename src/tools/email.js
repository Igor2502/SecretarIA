const getEmails = {
  name: "getEmails",
  description: "retorna todos os emails na caixa de entrada",
}

const sendEmail = {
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
}

const allFunctions = [
  getEmails,
  sendEmail,
];

export { allFunctions };