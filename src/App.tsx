import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RouterProvider,
  RootRoute,
  Route,
  createRouter,
} from "@tanstack/react-router";

import CharactersPage from "./pages/CharactersPage";
import CharacterDetailsPage from "./pages/CharacterDetailsPage";
import "./App.css";
const queryClient = new QueryClient();

const rootRoute = new RootRoute();

const indexRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "/",
  component: CharactersPage,
});

const characterRoute = new Route({
  getParentRoute: () => rootRoute,
  path: "character/$characterId",
  component: CharacterDetailsPage,
});

const routeTree = rootRoute.addChildren([indexRoute, characterRoute]);

const router = createRouter({
  routeTree,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export { characterRoute };
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

export default App;
