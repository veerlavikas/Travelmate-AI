import api from "./api";

export const createTrip = async (tripData) => {

  const response = await api.post("/trip/create", tripData);

  return response.data;

};

export const getUserTrips = async (userId) => {

  const response = await api.get(`/trip/user/${userId}`);

  return response.data;

};