

export const witnesses = {
  getDateTime: () => {
    const { meetingYear, meetingMonth, meetingDay } = getFormValues();
    const out = [meetingYear, meetingMonth, meetingDay];
    console.log("[MIDNIGHT CALL] getDateTime ->", out);
    return out;
  },
  getStartDateTime: () => {
    const { startHour, startMinute } = getFormValues();
    const out = [startHour, startMinute];
    console.log("[MIDNIGHT CALL] getStartDateTime ->", out);
    return out;
  },
  getEndDateTime: () => {
    const { endHour, endMinute } = getFormValues();
    const out = [endHour, endMinute];
    console.log("[MIDNIGHT CALL] getEndDateTime ->", out);
    return out;
  }
};



export const witness = {
    getDB_info: () => [employee_teir.variable, len_of_empoymet.variable, ST.varaible]
};