import React from "react";
import { Link, useLocation } from "react-router";
import { Dropdown, Skeleton } from "antd";
import type { MenuProps } from "antd";
import { useRole } from "../../../hooks/useRole.ts";
import { getAuthorizedNavItems } from "../../../config/ecommerceNavigation.ts";
import { useGetCategory } from "../../../queries/category/useGetCategory.tsx";

export const EComNavbar: React.FC = () => {
  const { role } = useRole();
  const location = useLocation();
  const { data, isLoading, error, isError } = useGetCategory();
  
  const categories = data?.result
  console.log(categories);
  

  if (isLoading) {
    return <Skeleton.Input active={isLoading} style={{width:"100%"}} />;
  }

  if(isError) console.error("Error fetching categories:", error);

  const authorizedNavItems = getAuthorizedNavItems(role);

  // Group role-specific inventory/management items for the navbar bar
  const managementNav = authorizedNavItems.find((item) => item.key === "inventory-group");

  const categoryMenuItems=(
    categoriesSlug: string,
    subcategories: [{ _id: string; name: string; slug: string }], 
  ): MenuProps["items"] => {
    const subcategory = subcategories?.map((s) => ({
      key: s._id,
      label: (
        <Link to={`/products?category=${categoriesSlug}&subcategory=${s.slug}`} className="font-medium">
          {s.name}
        </Link>
      ),
    }));
    return subcategory;
  }

  return (
    <nav className="w-full bg-slate-900 text-white text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-11">
          {/* Left Category Nav & Links */}
          <div className="flex items-center space-x-6 overflow-x-auto py-1 scrollbar-none">
            {/* Category Mega/Dropdown Trigger */}
           
            {/* Quick Category Badges */}
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.slug}`}
                className={`whitespace-nowrap hover:text-emerald-400 transition-colors font-medium text-xs sm:text-sm ${
                  location.search.includes(`category=${cat.slug}`) ? "text-emerald-400" : "text-slate-300"
                }`}
              >
              <Dropdown menu={{items: categoryMenuItems(cat.slug, cat.subcategory)}} placement="bottomLeft">
                  {cat.name}
                  </Dropdown>
              </Link>
            ))}
          </div>

          {/* Right Role-driven navigation shortcuts for SALES and ADMIN */}
          {managementNav && (
            <div className="hidden md:flex items-center space-x-4 pl-4 border-l border-slate-700">
              <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                {role} Mode:
              </span>
              <div className="flex items-center space-x-3 text-xs">
                <Link
                  to="/inventory"
                  className="hover:text-emerald-400 text-slate-200 font-medium"
                >
                  Inventory
                </Link>
                <Link
                  to="/inventory/upload-single"
                  className="hover:text-emerald-400 text-slate-200"
                >
                  + Add Product
                </Link>
                <Link
                  to="/inventory/upload-bulk"
                  className="hover:text-emerald-400 text-slate-200"
                >
                  Bulk Upload
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
