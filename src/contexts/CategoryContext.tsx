"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { CategoryDomainModel } from "../../types/domain/category.domain-model";

/* Sean Lester Benavides
Created category context */

export type CategoriesState = {
  categories: CategoryDomainModel[];
  setData: (data: { categories?: CategoryDomainModel[] }) => void;
};

const CategoryDataContext = createContext<CategoriesState | undefined>(
  undefined,
);

export function CategoryProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<CategoryDomainModel[]>([]);

  const setData = (data: { categories?: CategoryDomainModel[] }) => {
    if (data.categories !== undefined) setCategories(data.categories);
  };

  return (
    <CategoryDataContext.Provider
      value={{
        categories,
        setData,
      }}
    >
      {children}
    </CategoryDataContext.Provider>
  );
}

export function useCategoriesContext() {
  const context = useContext(CategoryDataContext);
  if (context === undefined) {
    throw new Error(
      "useCategoriesContext must be used within a CategoryProvider",
    );
  }
  return context;
}
