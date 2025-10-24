import { useState, useEffect } from "react";
import { AvionsRest } from "../../rest/avions.rest.js";

export default function Avions() {

    const [avionsSortedByEtatAndCounted, setAvionsSortedByEtatAndCounted] = useState([]);
    const [capaciteTotale, setCapaciteTotale] = useState([]);
    const [avionsSortedByCompagnieSortedAndCounted, setAvionsSortedByCompagnieSortedAndCounted] = useState([]);

    const fetchAvionsSortedByEtatAndCounted = async () => {
        try {
            const vols = await AvionsRest.volsSortedByStatutAndCounted();
            setAvionsSortedByEtatAndCounted(vols);
        } catch (error) {
            console.log("Sproutch fetchAvionsSortedByEtatAndCounted!");
        }
    };

    const fetchCapaciteTotale = async () => {
        try {
            const vols = await AvionsRest.getCapaciteTotale();
            setCapaciteTotale(vols);
        } catch (error) {
            console.log("Sproutch fetchCapaciteTotale!");
        }
    };

    const fetchAvionsSortedByCompagnieSortedAndCounted = async () => {
        try {
            const vols = await AvionsRest.getAvionsSortedByCompagnieSortedAndCounted();
            setAvionsSortedByCompagnieSortedAndCounted(vols);
        } catch (error) {
            console.log("Sproutch fetchAvionsSortedByCompagnieSortedAndCounted!");
        }
    };

    useEffect(() => {
        fetchAvionsSortedByEtatAndCounted();
        fetchCapaciteTotale();
        fetchAvionsSortedByCompagnieSortedAndCounted();
    });

    return (
        <div className="container">

            <div class="row d-flex justify-content-center">
                <h1>Avions</h1>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Avions répartis par leur état de fonctionnement: </h2>
                {
                    Object.entries(avionsSortedByEtatAndCounted).map(([cle, valeur]) => (
                        <div key={cle}>
                            {
                                valeur.avions.forEach(avion => {
                                    <pre>{JSON.parse(avion)}</pre>
                                })
                            }
                            <p>Nombre d'avion(s) dans cet état de fonctionnement : {valeur.count}</p>
                        </div>
                    ))
                }
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Capacité totale disponible : { capaciteTotale.capaciteDisponible } </h2>
            </div>

            <div class="row d-flex justify-content-center">
                <h2>Avions répartis par compagnie : </h2>
                {
                    Object.entries(avionsSortedByCompagnieSortedAndCounted).map(([cle, valeur]) => (
                        <div key={cle}>
                            {
                                valeur.avions.forEach(avion => {
                                    <pre>{JSON.parse(avion)}</pre>
                                })
                            }
                            <p>Nombre d'avion(s) dans cette compagnie : {valeur.count}</p>
                        </div>
                    ))
                }
            </div>

        </div>
    );
}