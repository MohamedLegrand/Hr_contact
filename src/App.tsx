import { Route, Routes } from 'react-router-dom'
import PageAccueil from './pages/PageAccueil'
import PageConnexion from './pages/PageConnexion'
import PageInscription from './pages/PageInscription'
import PageListeContacts from './pages/PageListeContacts'
import PageDetailContact from './pages/PageDetailContact'
import PageFormulaireContact from './pages/PageFormulaireContact'
import PageEtiquettes from './pages/PageEtiquettes'
import PageGroupes from './pages/PageGroupes'
import RouteProtegee from './composants/disposition/RouteProtegee'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PageAccueil />} />
      <Route path="/connexion" element={<PageConnexion />} />
      <Route path="/inscription" element={<PageInscription />} />
      <Route element={<RouteProtegee />}>
        <Route path="/contacts" element={<PageListeContacts />} />
        <Route path="/contacts/nouveau" element={<PageFormulaireContact />} />
        <Route path="/contacts/:id" element={<PageDetailContact />} />
        <Route path="/contacts/:id/modifier" element={<PageFormulaireContact />} />
        <Route path="/etiquettes" element={<PageEtiquettes />} />
        <Route path="/groupes" element={<PageGroupes />} />
      </Route>
    </Routes>
  )
}
