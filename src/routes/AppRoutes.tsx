import { BrowserRouter, Route, Routes } from "react-router-dom";
import { UserList } from "../features/users/UserList.tsx";
import { UserForm } from "../features/users/UserForm.tsx";
import { UserDetail } from "../features/users/UserDetail.tsx";
import { RootLayout } from "../components/RootLayout.tsx";

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. Definimos el Layout como la ruta principal */}
        <Route path="/" element={<RootLayout />}>
          {/* 2. Las rutas hijas van aquí adentro y pierden la barra "/" inicial */}
          <Route index element={<UserList />} />{" "}
          {/* 'index' significa que es la página de inicio (/) */}
          <Route path="new" element={<UserForm />} />
          <Route path="detail" element={<UserDetail />} />
          <Route path="edit/:id" element={<UserForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
