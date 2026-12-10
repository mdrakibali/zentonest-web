"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ContactActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="cta" size="sm" className="rounded-full" />}
      >
        Let’s talk
        <ChevronDown aria-hidden="true" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem render={<Link href="/contact#book" />}>
          Book now
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/contact#call" />}>
          Call now
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
