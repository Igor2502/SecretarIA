

const getTodayDate = {
  name: "getTodayDate",
  description: "retorna a data de hoje no formato yyyy-mm-dd",
}

const getEvents = {
  name: "getEvents",
  description: "retorna os eventos do calendário para um determinado dia",
  parameters: {
    type: "OBJECT",
    properties: {
      date: {
        type: "STRING",
        description: "A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd",
      },
    },
    required: ["date"],
  },
}

const scheduleEvent = {
  name: "scheduleEvent",
  description: "Marca um novo evento na agenda",
  parameters: {
    type: "OBJECT",
    properties: {
      title: {
        type: "STRING",
        description: "O título do evento",
      },
      date: {
        type: "STRING",
        description: "A data do evento, no formato yyyy-mm-dd",
      },
      time: {
        type: "STRING",
        description: "A hora do evento, no formato HH:MM",
      },
      attendees: {
        type: "ARRAY",
        items: { type: "STRING" },
        description: "Lista de nome de convidados para o evento",
      },
    },
    required: ["title", "date", "time"],
  },
}

const reScheduleEvent = {
  name: "reScheduleEvent",
  description: "Remarca um evento na agenda para um novo horário",
  parameters: {
    type: "OBJECT",
    properties: {
      title: {
        type: "STRING",
        description: "O título do evento para remarcar",
      },
      date: {
        type: "STRING",
        description: "A data do evento, no formato yyyy-mm-dd",
      },
      newTime: {
        type: "STRING",
        description: "A nova hora do evento, no formato HH:MM",
      },
    },
    required: ["title", "date", "newTime"],
  },
}

const allFunctions = [
  getTodayDate,
  getEvents,
  scheduleEvent,
  reScheduleEvent,
];

export { allFunctions };