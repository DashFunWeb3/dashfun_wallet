import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { LanguageProvider } from './components/language/Language'
import { AppRoute, routes } from './navigation/routes'

const setupRoute = (route: AppRoute) => {
  let P = () => <route.Component />;

  const subRoutes: React.JSX.Element[] = [];

  if (route.subRoutes != null && route.subRoutes.length > 0) {
    route.subRoutes.forEach(r => {
      subRoutes.push(setupRoute(r));
    })
  }

  const r = <Route key={route.path} path={route.path} Component={P} >
    {subRoutes}
  </Route>;

  return r;
}

function App() {
  const routesArr = []
  for (let index = 0; index < routes.length; index++) {
    const route = routes[index];

    // let P = () => <Page back={route.back} allowYScroll={route.allowYScroll}><route.Component /></Page>;
    // const r = <Route key={route.path} path={route.path} Component={P} />
    const r = setupRoute(route);
    routesArr.push(r);
  }
  return (
    <div id="appRoot" className="w-full h-full max-w-screen-md md:mx-auto p-4">
      <BrowserRouter>
        <LanguageProvider>
          <Routes>
            {routesArr}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </LanguageProvider>
      </BrowserRouter>
    </div>
  )
}

export default App
