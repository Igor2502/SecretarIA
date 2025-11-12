const calendar = {
  "2025-04-29": [
    {
      "title": "Reunião de Planejamento do Mês",
      "time": "09:00",
      "attendees": ["Igor", "Mariana", "Carlos"]
    }
  ],
  "2025-04-30": [
    {
      "title": "Apresentação do Novo Projeto",
      "time": "14:30",
      "attendees": ["João", "Ana", "Rafael", "Igor"]
    }
  ],
  "2025-05-01": [
    {
      "title": "Feriado - Dia do Trabalhador",
      "time": "00:00",
      "attendees": []
    },
    {
      "title": "Café com a Equipe",
      "time": "09:30",
      "attendees": ["Igor", "Camila", "Rafael"]
    }
  ],
  "2025-05-02": [
    {
      "title": "Revisão de Código - Sprint Atual",
      "time": "10:15",
      "attendees": ["Igor", "Camila"]
    },
    {
      "title": "Apresentação Interna de Resultados",
      "time": "15:00",
      "attendees": ["Mariana", "Felipe", "João"]
    }
  ],
  "2025-05-03": [
    {
      "title": "Encontro de Equipe no Parque",
      "time": "16:00",
      "attendees": []
    }
  ],
  "2025-05-04": [
    {
      "title": "Treinamento sobre Boas Práticas de Segurança",
      "time": "08:45",
      "attendees": ["Igor", "Luciana", "Rafael", "Camila"]
    }
  ],
  "2025-05-05": [
    {
      "title": "Reunião com Cliente Alpha",
      "time": "11:00",
      "attendees": ["Igor", "Luciana", "Felipe"]
    }
  ]
}

const getTodayDate = {
  declarations: {
    name: "getTodayDate",
    description: "retorna a data de hoje no formato yyyy-mm-dd",
  },
  function: () => {
    return "2025-11-12"
  }
}

const getEvents = {
  declarations: {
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
  },
  function: ({ date }) => {
    return calendar[date] ?? [];
  }
}

const scheduleEvent = {
  declarations: {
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
  },
  function: ({ title, date, time, attendees }) => {
    const eventList = calendar[date] ?? [];
    eventList.push({ title, time, attendees: attendees ?? [] });
    calendar[date] = eventList;

    return "Evento agendado com sucesso";
  }
}

const reScheduleEvent = {
  declarations: {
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
  },
  function: ({ title, date, newTime }) => {
    const eventList = calendar[date];

    if (eventList === null) {
      return "Evento não encontrado";
    }

    const eventIndex = eventList.findIndex((event) => event.title === title);

    if (eventIndex === -1) {
      return "Evento não encontrado";
    }

    calendar[date][eventIndex].time = newTime;

    return "Evento remarcado com sucesso";
  }
}

const allDefinitions = [
  getTodayDate,
  getEvents,
  scheduleEvent,
  reScheduleEvent,
];

export { allDefinitions };