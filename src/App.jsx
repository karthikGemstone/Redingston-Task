import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Backlog from './pages/Backlog'
import Layout from './layout/Layout'
import { PrimeReactProvider } from 'primereact/api';
import SummaryView from './sections/summary-view';
import DetailedView from './sections/detailed-view';
import DrillDown from './sections/drilldown-analysis';
import 'primereact/resources/themes/lara-light-green/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';


import useTabStore from './stores/tabstore';


const App = () => {



  const { tabName } = useTabStore();

  return (
    <PrimeReactProvider>
      <Layout>
        {/* <Backlog /> */}

        {
          tabName === "Summary View" ?
            <SummaryView /> :
            tabName === "Detailed View" ?
              <DetailedView /> :
              <DrillDown />
        }

      </Layout>
    </PrimeReactProvider>
  )
}

export default App;
