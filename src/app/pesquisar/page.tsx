import { Suspense } from "react";
import Search from "@/site/pages/Search";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Search />
    </Suspense>
  );
}
