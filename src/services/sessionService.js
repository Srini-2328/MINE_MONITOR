export const SESSION_KEYS = {
  name: 'supervisorName',
  id: 'supervisorId',
};

export function getSupervisorSession() {
  return {
    supervisorName: localStorage.getItem(SESSION_KEYS.name) || 'Supervisor',
    supervisorId: localStorage.getItem(SESSION_KEYS.id) || 'N/A',
  };
}

