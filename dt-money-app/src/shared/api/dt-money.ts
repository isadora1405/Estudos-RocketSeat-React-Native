import { AppError } from './../helpers/AppError';
import axios from "axios"
import { Platform } from "react-native"
import { addTokenToRequest } from '../helpers/axios.helper';

const IP_MAQUINA = "10.0.0.114"; 

const baseURL = Platform.select({
  ios: `http://${IP_MAQUINA}:3001`,
  android: `http://${IP_MAQUINA}:3001`,
});


export const dtMoneyApi = axios.create({
  baseURL,
})

addTokenToRequest(dtMoneyApi)

dtMoneyApi.interceptors.response.use(
  (config) => config, 
  (error)=> {
    if(error.response && error.response.data) {
      return Promise.reject(new AppError(error.response.data.message))
    } else {
      return Promise.reject(new AppError("Falha na requisição"))
    }
  }
)