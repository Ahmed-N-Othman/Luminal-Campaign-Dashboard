import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Home/Home";
import Notfound from "./components/Notfound/Notfound";
import Influencer from "./components/Influencer/Influencer";
import CampaignDetails from "./components/CampaignDetails/CampaignDetails";
import Createcampain from "./components/Createcampain/Createcampain";
import Login from "./components/Login/Login";
import Campains from "./components/Campains/Campains";
import ProtectsRoutes from "./components/protect-routes/ProtectsRoutes";
import Entrypoint from "./components/Entrypoint/Entrypoint";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import EditCampaign from "./components/EditCampaigns/EditCampaigns";
import InfluencerDetails from "./components/InfluencerDetails/InfluencerDetails";
import Reports from "./components/Reports/Reports";
import Settings from "./components/Settings/Settings";

const queryClient = new QueryClient();

function App() {
  let routes = createBrowserRouter([
    { path: "/login", element: <Login /> },
    { path: "/", element: <Entrypoint /> },

    {
      element: <ProtectsRoutes />,
      children: [
        {
          path: "/dashboard",
          element: <Layout />,
          children: [
            { index: true, element: <Home /> },
            { path: "campaigns", element: <Campains /> },
            { path: "influencers", element: <Influencer /> },
            { path: "reports", element: <Reports /> },
            { path: "settings", element: <Settings /> },
            

            { path: "campaigns/createcampaign", element: <Createcampain /> },
            { path: "campaigns/:id/edit", element: <EditCampaign /> },

            {
              path: "campaigns/:id",
              element: <CampaignDetails />,
            },
            {
              path: "influencers/:id",
              element: <InfluencerDetails />,
            },
          ],
        },
      ],
    },
    { path: "*", element: <Notfound /> },
  ]);
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Toaster />
        <RouterProvider router={routes}></RouterProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
