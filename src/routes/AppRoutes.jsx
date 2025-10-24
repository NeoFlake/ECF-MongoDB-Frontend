import { Routes, Route } from "react-router-dom";
import { ROADS } from "../constantes/roads.constantes.js";
import Avions from "../views/Avions/Avions.jsx";
import Billets from "../views/Billets/Billets.jsx";
import Homepage from "../views/Homepage/Homepage.jsx";
import Passagers from "../views/Passagers/Passagers.jsx";
import Vols from "../views/Vols/Vols.jsx";

const AppRoutes = () => {

    return (
        <Routes>
            <Route path={`/${ROADS.AVIONS}`} element={<Avions />} /> {/* Vue de display des données sur les avions */}
            <Route path={`/${ROADS.BILLETS}`} element={<Billets />} /> {/* Vue de display des données sur les billets */}
            <Route path={`/${ROADS.HOMEPAGE}`} element={<Homepage />} /> {/* Vue de display des données sur les vols */}
            <Route path={`/${ROADS.PASSAGERS}`} element={<Passagers />} /> {/* Vue de display des données sur les passagers */}
            <Route path={`/${ROADS.VOLS}`} element={<Vols />} /> {/* Vue de display des données sur les vols */}
            <Route path="*" element={<NotFound />}></Route> {/* Vue par défaut lors d'un mauvais routage */}
        </Routes>
    );
}

export default AppRoutes;