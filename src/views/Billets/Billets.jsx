import { useState, useEffect } from "react";
import { BilletsRest } from "../../rest/billets.rest.js";

export default function Billets() {

    const [billetVenduAndCount, setBilletVenduAndCount] = useState([]);
    const [caGenere, setCAGenere] = useState([]);
    const [classeMostSelled, setClasseMostSelled] = useState([]);
    const [billetAnnulesAndCount, setBilletAnnulesAndCount] = useState([]);

    const fetchBilletVenduAndCount = async () => {
        try {
            const billets = await BilletsRest.getBilletVenduAndCount();
            setBilletVenduAndCount(billets);
        } catch (error) {
            console.log("Sproutch fetchBilletVenduAndCount!");
        }
    };

    const fetchCAGenere = async () => {
        try {
            const billets = await BilletsRest.getCAGenere();
            setCAGenere(billets);
        } catch (error) {
            console.log("Sproutch fetchCAGenere!");
        }
    };

    const fetchClasseMostSelled = async () => {
        try {
            const billets = await BilletsRest.getByClasseMostSelled();
            setClasseMostSelled(billets);
        } catch (error) {
            console.log("Sproutch fetchClasseMostSelled!");
        }
    };

    const fetchBilletAnnulesAndCount = async () => {
        try {
            const billets = await BilletsRest.getBilletAnnulesAndCount();
            setBilletAnnulesAndCount(billets);
        } catch (error) {
            console.log("Sproutch fetchBilletAnnulesAndCount!");
        }
    };

    useEffect(() => {
        fetchBilletVenduAndCount();
        fetchCAGenere();
        fetchClasseMostSelled();
        fetchBilletAnnulesAndCount();
    });

    // const [billetAnnulesAndCount, setBilletAnnulesAndCount] = useState([]);

    return (
        <div className="container">

            <div class="row d-flex justify-content-center">
                <h1>Billets</h1>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Liste des billets vendus ce mois-ci et décompte</h2>
                {
                    billetVenduAndCount.billets.forEach(billet => {
                        <pre>{JSON.parse(billet)}</pre>
                    })
                }
                <p>Nombre de billet(s) vendu(s) ce mois-ci : {billetVenduAndCount.count}</p>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Chiffre d'affaire généré: { caGenere.caGenere } </h2>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Classe la plus vendus: { classeMostSelled.classe } </h2>
                <p>Nombre de billets vendus pour cette classe: { classeMostSelled.nombreBillets }</p>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Liste des billets annulés et décompte</h2>
                {
                    billetAnnulesAndCount.billets.forEach(billet => {
                        <pre>{JSON.parse(billet)}</pre>
                    })
                }
                <p>Nombre de billet(s) annulé(s) : {billetAnnulesAndCount.count}</p>
            </div>

        </div>
    );
}