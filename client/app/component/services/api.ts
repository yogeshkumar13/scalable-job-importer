import axios from "axios";
export const getLogs = async () =>
  (await axios.get("http://localhost:5000/api/import-logs")).data;
