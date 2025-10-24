import axios from "../../axios.config.js";
import { REST_ROADS } from "../constantes/rest.roads.constantes.js";

export const BilletsRest = {

    getByBilletVenduAndCount: async () => {
        try {
            const billets = (await axios.get(`${REST_ROADS.BILLETS.ROOT}${REST_ROADS.BILLETS.VENDU_CE_MOIS}`)).data;
            return billets;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getCAGenere: async () => {
        try {
            const billets = (await axios.get(`${REST_ROADS.BILLETS.ROOT}${REST_ROADS.BILLETS.CONFIRME}${REST_ROADS.BILLETS.CA_GENERE}`)).data;
            return billets;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getByClasseMostSelled: async () => {
        try {
            const billets = (await axios.get(`${REST_ROADS.BILLETS.ROOT}${REST_ROADS.BILLETS.CLASSE}${REST_ROADS.BILLETS.PLUS_VENDUE}`)).data;
            return billets;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getBilletAnnulesAndCount: async () => {
        try {
            const billets = (await axios.get(`${REST_ROADS.BILLETS.ROOT}${REST_ROADS.BILLETS.ANNULE}`)).data;
            return billets;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    },

    getTauxAnnulation: async () => {
        try {
            const billets = (await axios.get(`${REST_ROADS.BILLETS.ROOT}${REST_ROADS.BILLETS.TAUX_ANNULATION}`)).data;
            return billets;
        } catch (error) {
            throw Error(error.response.data.message);
        }
    }

}