import { useState } from "react";
import MainLayout from "./layouts/MainLayout/MainLayout";
import AppRouter from "./app/router/AppRouter";

function App() {
  const [search, setSearch] = useState("");

  return (
    <MainLayout search={search} setSearch={setSearch}>
      <AppRouter search={search} />
    </MainLayout>
  );
}

export default App;