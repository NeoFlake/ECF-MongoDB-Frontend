import { useState, useEffect } from "react";
import { VolsRest } from "../../rest/vols.rest.js";
import { AvionsRest } from "../../rest/avions.rest.js";
import { PassagersRest } from "../../rest/passagers.rest.js";

export default function Homepage() {

    const [volActifAndCount, setVolActifAndCount] = useState([]);
    const [avionsEnServiceAndCount, setAvionsEnServiceAndCount] = useState([]);
    const [countOfPassager, setCountOfPassager] = useState([]);
    const [totalBilletVendu, setTotalBilletVendu] = useState([]);
    const [caGenere, setCAGenere] = useState([]);
    const [tauxAnnulation, setTauxAnnulation] = useState([]);

    const fetchVolActifAndCount = async () => {
        try {
            const vols = await VolsRest.getVolActifAndCount();
            setVolActifAndCount(vols);
        } catch (error) {
            console.log("Sproutch fetchVolActifAndCount!");
        }
    };

    const fetchAvionsEnServiceAndCount = async () => {
        try {
            const avions = await AvionsRest.getAvionsEnServiceAndCount();
            setAvionsEnServiceAndCount(avions);
        } catch (error) {
            console.log("Sproutch fetchAvionsEnServiceAndCount!");
        }
    };

    const fetchCountOfPassager = async () => {
        try {
            const passagers = await PassagersRest.getCountOfPassager();
            setCountOfPassager(passagers);
        } catch (error) {
            console.log("Sproutch fetchCountOfPassager!");
        }
    };

    const fetchTotalBilletVendu = async () => {
        try {
            const billets = await BilletsRest.getTotalBilletVendu();
            setTotalBilletVendu(billets);
        } catch (error) {
            console.log("Sproutch fetchTotalBilletVendu!");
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

    const fetchTauxAnnulation = async () => {
        try {
            const billets = await BilletsRest.getTauxAnnulation();
            setTauxAnnulation(billets);
        } catch (error) {
            console.log("Sproutch fetchTauxAnnulation!");
        }
    };

    useEffect(() => {
        fetchVolActifAndCount();
        fetchAvionsEnServiceAndCount();
        fetchCountOfPassager();
        fetchTotalBilletVendu();
        fetchCAGenere();
        fetchTauxAnnulation();
    });

    return (
        <div className="container">

            <div class="row d-flex justify-content-center">
                <h1>Accueil</h1>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Vol(s) actif(s) répertorié(s)</h2>
                {
                    volActifAndCount.vols.forEach(vol => {
                        <pre>{JSON.parse(vol)}</pre>
                    })
                }
                <p>Nombre de vol(s) actif(s) répertorié(s) : {volActifAndCount.count}</p>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Avion(s) en service(s) répertori(é)</h2>
                {
                    avionsEnServiceAndCount.avions.forEach(vol => {
                        <pre>{JSON.parse(vol)}</pre>
                    })
                }
                <p>Nombre d'avion(s) en service(s) répertorié(s) : {avionsEnServiceAndCount.count}</p>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Nombres totaux de passagers : {countOfPassager.count} </h2>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Nombres totaux de billets vendus : {totalBilletVendu.count} </h2>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Chiffre d'affaire généré: {caGenere.caGenere} </h2>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Taux de billets annulés sur l'ensemble des billets vendus : {tauxAnnulation.tauxAnnulation} </h2>
            </div>

        </div>
    );

}