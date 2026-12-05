import { BrowserRouter, Route, Routes } from "react-router";
import { challenges } from "./challenges/registry";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          {challenges.map((challenge) => {
            const Page = challenge.component;
            return (
              <Route
                key={challenge.slug}
                path={`/challenges/${challenge.slug}`}
                element={<Page />}
              />
            );
          })}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
