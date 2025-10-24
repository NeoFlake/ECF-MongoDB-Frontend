import axios from "../../axios.config.js";
import { REST_ROADS } from "../constantes/rest.roads.constantes.js";

export const AvionsRest = {

    getAvionsSortedByEtatAndCounted: async () => {
        try {
            const avions = (await axios.get(`${REST_ROADS.AVIONS.ROOT}${REST_ROADS.AVIONS.EN_SERVICE}${REST_ROADS.VOLS.SORTED}`)).data;
            return avions;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getCapaciteTotale: async () => {
        try {
            const avions = (await axios.get(`${REST_ROADS.AVIONS.ROOT}${REST_ROADS.AVIONS.CAPACITE}`)).data;
            return avions;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getAvionsSortedByCompagnieSortedAndCounted: async () => {
        try {
            const avions = (await axios.get(`${REST_ROADS.AVIONS.ROOT}${REST_ROADS.AVIONS.COMPAGNIE}${REST_ROADS.VOLS.SORTED}`)).data;
            return avions;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getAvionsEnServiceAndCount: async () => {
        try {
            const avions = (await axios.get(`${REST_ROADS.AVIONS.ROOT}${REST_ROADS.AVIONS.EN_SERVICE}${REST_ROADS.AVIONS.COMPTER}`)).data;
            return avions;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    }

}