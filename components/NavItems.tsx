"use client"
import { NAV_ITEMS } from "@/lib/Constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import React from "react"

function NavItems() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/"
    return pathname.startsWith(path)
  }

  return (
    <ul className="nav-list">
      {NAV_ITEMS.map(({ href, title }) => (
        <li key={href}>
          <Link
            href={href}
            className={`transition-colors hover:text-yellow-500 ${
              isActive(href) ? "text-gray-100" : "text-gray-500"
            }`}
          >
            {title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default NavItems
