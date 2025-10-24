import { useState, useEffect } from "react";
import { PassagersRest } from "../../rest/passagers.rest.js";

export default function Passagers() {

    const [passagerEnregistreeAndCount, setPassagerEnregistreeAndCount] = useState([]);
    const [passagerDuMoisAndCount, setPassagerDuMoisAndCount] = useState([]);

    const fetchPassagerEnregistreeAndCount = async () => {
        try {
            const vols = await PassagersRest.getByPassagerEnregistreeAndCount();
            setPassagerEnregistreeAndCount(vols);
        } catch (error) {
            console.log("Sproutch fetchPassagerEnregistreeAndCount!");
        }
    };

    const fetchPassagerDuMoisAndCount = async () => {
        try {
            const vols = await PassagersRest.getByPassagerDuMoisAndCount();
            setPassagerDuMoisAndCount(vols);
        } catch (error) {
            console.log("Sproutch fetchPassagerDuMoisAndCount!");
        }
    };

    useEffect(() => {
        fetchPassagerEnregistreeAndCount();
        fetchPassagerDuMoisAndCount();
    });

    return (
        <div className="container">

            <div class="row d-flex justify-content-center">
                <h1>Passagers</h1>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Liste des passagers enregistrés et décompte</h2>
                {
                    passagerEnregistreeAndCount.passagers.forEach(passager => {
                        <pre>{JSON.parse(passager)}</pre>
                    })
                }
                <p>Nombre de passagers enregistrés : {passagerEnregistreeAndCount.count}</p>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Liste des passagers du mois et décompte</h2>
                {
                    passagerDuMoisAndCount.passagers.forEach(passager => {
                        <pre>{JSON.parse(passager)}</pre>
                    })
                }
                <p>Nombre de passagers du mois : {passagerDuMoisAndCount.count}</p>
            </div>

        </div>
    );
}