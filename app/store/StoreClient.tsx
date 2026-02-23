"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ChevronDownIcon, Squares2X2Icon } from "@heroicons/react/20/solid";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

import ProductGrid from "./ProductGrid";
import type { ProductCategory } from "../../src/lib/types";

const sortOptions = [
  { name: "Mais populares", href: "#", current: true },
  { name: "Mais recentes", href: "#", current: false },
  { name: "Preço: baixo → alto", href: "#", current: false },
  { name: "Preço: alto → baixo", href: "#", current: false },
];

const categories: Array<{ name: string; value: ProductCategory }> = [
  { name: "Ossos e articulações", value: "bone-health" },
  { name: "Imunidade", value: "immune" },
  { name: "Saúde sexual", value: "sexual-wellness" },
  { name: "Sono e cérebro", value: "sleep-brain" },
  { name: "Prevenção diabetes", value: "blood-sugar" },
  { name: "Alívio de desconforto", value: "digestive" },
];

function classNames(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function isProductCategory(value: string | null): value is ProductCategory {
  if (!value) return false;
  return (
    value === "bone-health" ||
    value === "immune" ||
    value === "sexual-wellness" ||
    value === "sleep-brain" ||
    value === "blood-sugar" ||
    value === "digestive"
  );
}

export default function StoreClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const activeCategory: ProductCategory | undefined = isProductCategory(categoryParam) ? categoryParam : undefined;

  const selectedCategory = useMemo(() => {
    if (!activeCategory) return "Categorias";
    return categories.find((c) => c.value === activeCategory)?.name ?? "Categorias";
  }, [activeCategory]);

  return (
    <div className="bg-white">
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-baseline justify-between border-b border-gray-200 pt-24 pb-6">
          <h1 className="[font-family:var(--font-jost)] text-4xl font-semibold tracking-tight text-[#0F6D40]">
            Loja
          </h1>

          <div className="flex items-center gap-6">
            {/* MOBILE categories dropdown */}
            <Menu as="div" className="relative inline-block text-left lg:hidden">
              <MenuButton className="group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                {selectedCategory}
                <ChevronDownIcon
                  aria-hidden="true"
                  className="-mr-1 ml-1 h-5 w-5 shrink-0 text-gray-400 group-hover:text-gray-500"
                />
              </MenuButton>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black/5 transition focus:outline-none data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <div className="py-1">
                  <MenuItem>
                    <Link
                      href="/store"
                      className={classNames(
                        "block px-4 py-2 text-sm text-gray-700",
                        !activeCategory && "font-medium text-gray-900",
                        "data-focus:bg-gray-100 data-focus:outline-none"
                      )}
                    >
                      Todos os produtos
                    </Link>
                  </MenuItem>

                  {categories.map((cat) => (
                    <MenuItem key={cat.value}>
                      <Link
                        href={`/store?category=${cat.value}`}
                        className={classNames(
                          "block px-4 py-2 text-sm text-gray-700",
                          activeCategory === cat.value && "font-medium text-gray-900",
                          "data-focus:bg-gray-100 data-focus:outline-none"
                        )}
                      >
                        {cat.name}
                      </Link>
                    </MenuItem>
                  ))}
                </div>
              </MenuItems>
            </Menu>

            {/* Sort menu */}
            <Menu as="div" className="relative inline-block text-left">
              <MenuButton className="[font-family:var(--font-quicksand)] group inline-flex justify-center text-sm font-medium text-gray-700 hover:text-gray-900">
                Ordenar
                <ChevronDownIcon
                  aria-hidden="true"
                  className="-mr-1 ml-1 h-5 w-5 shrink-0 text-gray-400 group-hover:text-gray-500 cursor-pointer"
                />
              </MenuButton>

              <MenuItems
                transition
                className="absolute right-0 z-10 mt-2 w-44 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black/5 transition focus:outline-none data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
              >
                <div className="py-1">
                  {sortOptions.map((opt) => (
                    <MenuItem key={opt.name}>
                      <a
                        href={opt.href}
                        className={classNames(
                          opt.current ? "font-medium text-gray-900" : "text-gray-500",
                          "[font-family:var(--font-quicksand)] block px-4 py-2 text-sm data-focus:bg-gray-100 data-focus:outline-none"
                        )}
                      >
                        {opt.name}
                      </a>
                    </MenuItem>
                  ))}
                </div>
              </MenuItems>
            </Menu>

            <button type="button" className="-m-2 p-2 text-gray-400 hover:text-gray-500">
              <span className="sr-only">Ver grelha</span>
              <Squares2X2Icon aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Layout */}
        <section aria-labelledby="products-heading" className="pt-6 pb-24">
          <h2 id="products-heading" className="sr-only">
            Produtos
          </h2>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
            <aside className="[font-family:var(--font-quicksand)] hidden lg:block">
              <h3 className="text-sm font-semibold text-gray-900 [opacity:40%]">Categorias</h3>

              <ul
                role="list"
                className="[font-family:var(--font-quicksand)] mt-4 space-y-4 border-b border-gray-200 pb-6 text-sm font-regular text-gray-700"
              >
                <li>
                  <Link
                    href="/store"
                    className={classNames("hover:text-gray-700", !activeCategory && "font-bold text-gray-900")}
                  >
                    Todos os produtos
                  </Link>
                </li>

                {categories.map((cat) => (
                  <li key={cat.value}>
                    <Link
                      href={`/store?category=${cat.value}`}
                      className={classNames(
                        "hover:text-gray-700",
                        activeCategory === cat.value && "font-semibold text-gray-900"
                      )}
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="lg:col-span-3">
              <ProductGrid category={activeCategory} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
