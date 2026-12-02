"use client";

import { useCategoriesContext } from "@/contexts/CategoryContext";
import { useEffect } from "react";
import { CategoryDomainModel } from "../../../types/domain/category.domain-model";

/* Sean Lester Benavides
Created dashboard data provider */

export default function DashboardDataProvider({
  children,
  categories,
}: {
  children: React.ReactNode;
  categories: CategoryDomainModel[];
}) {
  const { setData } = useCategoriesContext();

  useEffect(() => {
    setData({
      categories,
    });
  }, [categories, setData]);
  return <>{children}</>;
}
