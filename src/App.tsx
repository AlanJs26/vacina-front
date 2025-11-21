import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { SWRConfig } from "swr";

function App() {
  return (
    <SWRConfig
      value={{
        revalidateOnFocus: false,
      }}
    >
      <RouterProvider router={router} />
    </SWRConfig>
  );
}

export default App;
