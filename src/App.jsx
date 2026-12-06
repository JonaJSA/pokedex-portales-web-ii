import { HashRouter, Navigate, Route, Routes } from 'react-router';
import { DashBoard } from './pages/Dashboard';
import { Detail } from './pages/Detail';
import { Layout } from './pages/Layout';
import { MyCollection } from './pages/MyCollection';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<DashBoard />} />
          <Route path="detail/:pokecod" element={<Detail />} />
          <Route path="my-collection" element={<MyCollection />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
