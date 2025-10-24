import axios from "../../axios.config.js";
import { REST_ROADS } from "../constantes/rest.roads.constantes.js";

export const PassagersRest = {

    getByPassagerEnregistreeAndCount: async () => {
        try {
            const passagers = (await axios.get(`${REST_ROADS.PASSAGERS.ROOT}${REST_ROADS.PASSAGERS.ENREGISTRE}`)).data;
            return passagers;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getByPassagerDuMoisAndCount: async () => {
        try {
            const passagers = (await axios.get(`${REST_ROADS.PASSAGERS.ROOT}${REST_ROADS.PASSAGERS.DU_MOIS}`)).data;
            return passagers;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getCountOfPassager: async () => {
        try {
            const passagers = (await axios.get(`${REST_ROADS.PASSAGERS.ROOT}${REST_ROADS.PASSAGERS.TOTAL_PASSAGER}`)).data;
            return passagers;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    }

}