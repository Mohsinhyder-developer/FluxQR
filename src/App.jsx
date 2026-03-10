import React, { useState, useCallback } from 'react'
import { IonApp, IonRouterOutlet, IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel } from '@ionic/react'
import { IonReactHashRouter } from '@ionic/react-router'
import { Route, Redirect } from 'react-router'
import { qrCode, sparkles, bookmark, statsChart, scan, settingsOutline } from 'ionicons/icons'

import GeneratePage from './pages/GeneratePage'
import SavedPage from './pages/SavedPage'
import TrackingPage from './pages/TrackingPage'
import BulkPage from './pages/BulkPage'
import TemplatesPage from './pages/TemplatesPage'
import ScannerPage from './pages/ScannerPage'
import SettingsPage from './pages/SettingsPage'
import SplashScreen from './components/SplashScreen'
import FloatingParticles from './components/FloatingParticles'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const handleSplashDone = useCallback(() => setShowSplash(false), [])

  return (
    <IonApp>
      {showSplash && <SplashScreen onDone={handleSplashDone} />}
      <FloatingParticles />
      <IonReactHashRouter>
        <IonTabs>
          <IonRouterOutlet>
            <Route exact path="/generate" component={GeneratePage} />
            <Route exact path="/saved" component={SavedPage} />
            <Route exact path="/tracking" component={TrackingPage} />
            <Route exact path="/bulk" component={BulkPage} />
            <Route exact path="/templates" component={TemplatesPage} />
            <Route exact path="/scanner" component={ScannerPage} />
            <Route exact path="/settings" component={SettingsPage} />
            <Redirect exact from="/" to="/generate" />
          </IonRouterOutlet>

          <IonTabBar slot="bottom" className="ion-tab-bar-pro">
            <IonTabButton tab="generate" href="/generate">
              <IonIcon icon={qrCode} />
              <IonLabel>Create</IonLabel>
            </IonTabButton>
            <IonTabButton tab="scanner" href="/scanner">
              <IonIcon icon={scan} />
              <IonLabel>Scan</IonLabel>
            </IonTabButton>
            <IonTabButton tab="templates" href="/templates">
              <IonIcon icon={sparkles} />
              <IonLabel>Templates</IonLabel>
            </IonTabButton>
            <IonTabButton tab="saved" href="/saved">
              <IonIcon icon={bookmark} />
              <IonLabel>Library</IonLabel>
            </IonTabButton>
            <IonTabButton tab="tracking" href="/tracking">
              <IonIcon icon={statsChart} />
              <IonLabel>Insights</IonLabel>
            </IonTabButton>
            <IonTabButton tab="settings" href="/settings">
              <IonIcon icon={settingsOutline} />
              <IonLabel>Settings</IonLabel>
            </IonTabButton>
          </IonTabBar>
        </IonTabs>
      </IonReactHashRouter>
    </IonApp>
  )
}
