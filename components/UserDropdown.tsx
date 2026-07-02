"use client"
import React from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { LogOut } from "lucide-react"
import NavItems from "./NavItems"

function UserDropdown() {
  const router = useRouter()

  const handleSignOut = async () => {
    router.push("/sign-in")
  }

  const user = { name: "John", email: "contact@signalist.com" }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="flex cursor-pointer items-center gap-3 text-gray-400 hover:bg-gray-800 hover:text-yellow-500"
        >
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback className="bg-yellow-500 text-sm font-bold text-yellow-900">
              {user.name[0]}
            </AvatarFallback>
          </Avatar>
          <div className="hidden flex-col items-start md:flex">
            <span className="text-base font-medium text-gray-400">
              {user.name}
            </span>
          </div>
        </Button>
      </DropdownMenuTrigger>

      {/* Added border-gray-600 and bg-gray-800 to fit your custom styles */}
      <DropdownMenuContent className="min-w-50 border-gray-600 bg-gray-800 text-gray-400">
        <DropdownMenuLabel>
          <div className="relative flex items-center gap-3 py-2">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback className="bg-yellow-500 text-sm font-bold text-yellow-900">
                {user.name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-base font-medium text-gray-400">
                {user.name}
              </span>
              <span className="text-sm text-gray-500">{user.email}</span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-gray-600" />

        {/* Fixed text-md to text-base, adjusted hover state to play nice with Radix primitives */}
        <DropdownMenuItem
          onClick={handleSignOut}
          className="group flex cursor-pointer items-center text-base font-medium text-gray-100 transition-colors focus:bg-gray-700/50 focus:text-yellow-500"
        >
          <LogOut className="mr-2 h-4 w-4 text-red-500 transition-colors group-focus:text-red-400" />
          Logout
        </DropdownMenuItem>

        {/* Responsive mobile menu wrapper */}
        <div className="sm:hidden">
          <DropdownMenuSeparator className="bg-gray-600" />
          <nav className="p-1">
            <NavItems />
          </nav>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown
