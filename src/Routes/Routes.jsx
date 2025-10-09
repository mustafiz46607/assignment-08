import React from 'react';
import { createBrowserRouter } from "react-router";
import Root from '../Pages/Root/Root';
import ErrorPage from '../Pages/Error-page/ErrorPage';
import Home from '../Pages/Home/Home';
import Apps from '../Pages/Apps/Apps';
import AppsDetails from '../Pages/AppsDetails/AppsDetails';
import Instalation from '../Pages/Installation/Installation';
import InstalledApp from '../Pages/InstalledApp/InstalledApp';
import Installation from '../Pages/Installation/Installation';


export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<ErrorPage></ErrorPage>,
    children:[
      {
        index:true,
        loader:()=>fetch('/top_app_data.json'),
        
        path:"/",
        Component:Home
      },
      {
        path:'/Apps',
        loader:()=>fetch('/all_apps_data.json'),
        Component: Apps
      },
      {
        path:'/AppsDetails/:id',
         loader:()=>fetch('/all_apps_data.json'),
        Component: AppsDetails
      },
      {
        path:'/Installation',
        loader:()=>fetch('/all_apps_data.json'),
        Component: Installation,
      },
    ]
  },
]);
