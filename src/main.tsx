import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter, Route, Routes } from "react-router";
import WeaponsListing from './weapons-listing/WeaponsListing.tsx';
import { WeaponInfo } from './weapon-info/WeaponInfo.tsx';
import { SkinListing } from './skins/SkinListing.tsx';
import { SkinInfo } from './skins/SkinInfo.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<App />} />
        
        <Route path="/weapons" element={<WeaponsListing />} />

        <Route path="/weapon/skins/:uuid" element={<SkinListing />} />

        <Route path='/weapon-info/:uuid' element={<WeaponInfo />}></Route>
        
        <Route path='/weapon/skin-info/:uuid' element={<SkinInfo />}></Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
//<Route path="/weapons" element={<WeaponListing />} />

        //<Route path="/weapon/:uuid" element="{<}" />