import axios from "../../axios.config.js";
import { REST_ROADS } from "../constantes/rest.roads.constantes.js";

export const VolsRest = {

    getVolsSortedByStatutAndCounted: async () => {
        try {
            const vols = (await axios.get(`${REST_ROADS.VOLS.ROOT}${REST_ROADS.VOLS.STATUT}${REST_ROADS.VOLS.SORTED}`)).data;
            return vols;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getVolsSortedByCompagnieAerienneAndCounted: async () => {
        try {
            const vols = (await axios.get(`${REST_ROADS.VOLS.ROOT}${REST_ROADS.VOLS.COMPAGNIE}${REST_ROADS.VOLS.SORTED}`)).data;
            return vols;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getVolOfThisMonthAndCounted: async () => {
        try {
            const vols = (await axios.get(`${REST_ROADS.VOLS.ROOT}${REST_ROADS.VOLS.VOL_DU_MOIS}`)).data;
            return vols;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getVolActifAndCount: async () => {
        try {
            const vols = (await axios.get(`${REST_ROADS.VOLS.ROOT}${REST_ROADS.VOLS.ACTIF}`)).data;
            return vols;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    }

}