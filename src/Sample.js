// This file contains simple logic for hospital appointment booking

export function handleAppointment(name, date) {
  if (!name || !date) {
    return "❌ Please fill all details!";
  }
  return `✅ Appointment confirmed for ${name} on ${date}`;
}
