import { useState, useEffect } from "react";
import { VolsRest } from "../../rest/vols.rest.js";

export default function Vols() {

    const [volsSortedByStatutAndCounted, setVolsSortedByStatutAndCounted] = useState([]);
    const [volsSortedByCompagnieAerienneAndCounted, setVolsSortedByCompagnieAerienneAndCounted] = useState([]);
    const [volOfThisMonthAndCounted, setVolOfThisMonthAndCounted] = useState([]);

    const fetchVolsSortedByStatutAndCounted = async () => {
        try {
            const vols = await VolsRest.getVolsSortedByStatutAndCounted();
            setVolsSortedByStatutAndCounted(vols);
        } catch (error) {
            console.log("Sproutch fetchVolsSortedByStatutAndCounted!");
        }
    };

    const fetchVolsSortedByCompagnieAerienneAndCounted = async () => {
        try {
            const vols = await VolsRest.getVolsSortedByCompagnieAerienneAndCounted();
            setVolsSortedByCompagnieAerienneAndCounted(vols);
        } catch (error) {
            console.log("Sproutch fetchVolsSortedByCompagnieAerienneAndCounted!");
        }
    };

    const fetchVolOfThisMonthAndCounted = async () => {
        try {
            const vols = await VolsRest.getVolOfThisMonthAndCounted();
            setVolOfThisMonthAndCounted(vols);
        } catch (error) {
            console.log("Sproutch fetchVolOfThisMonthAndCounted!");
        }
    };

    useEffect(() => {
        fetchVolsSortedByStatutAndCounted();
        fetchVolsSortedByCompagnieAerienneAndCounted();
        fetchVolOfThisMonthAndCounted();
    });

    return (
        <div className="container">

            <div class="row d-flex justify-content-center">
                <h1>Vols</h1>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Vols triés par statut</h2>
                {
                    Object.entries(volsSortedByStatutAndCounted).map(([cle, valeur]) => (
                        <div key={cle}>
                            {
                                valeur.vols.forEach(vol => {
                                    <pre>{JSON.parse(vol)}</pre>
                                })
                            }
                            <p>Nombre de vol avec cette compagnie: {valeur.count}</p>
                        </div>
                    ))
                }
            </div>
            <div class="row d-flex justify-content-center">
                <h2>Vols triés par compagnie aériennes et comptés</h2>
                {
                    Object.entries(volsSortedByCompagnieAerienneAndCounted).map(([cle, valeur]) => (
                        <div key={cle}>
                            {
                                valeur.vols.forEach(vol => {
                                    <pre>{JSON.parse(vol)}</pre>
                                })
                            }
                            <p>Nombre de vol avec cette compagnie: {valeur.count}</p>
                        </div>
                    ))
                }
            </div>
            <div class="row d-flex justify-content-center">
                <h2>Vols prévus ce mois-ci</h2>
                {
                    volOfThisMonthAndCounted.vols.forEach(vol => {
                        <pre>{ JSON.parse(vol) }</pre>
                    })
                }
                <p>Nombre de vol prévu ce mois-ci: { volOfThisMonthAndCounted.count }</p>
            </div>
        </div>
    );
}