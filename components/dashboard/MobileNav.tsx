'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Menu, X, Layout, Server, Users, UserCog, Search, Mic, ShoppingCart, Clipboard, LifeBuoy } from 'lucide-react';
import { LogOutButton } from '@/components/auth/logout-button';

const NAV_ITEMS = [
    { href: '/dashboard', label: 'Dashboard', icon: Layout },
    { href: '/dashboard/machines', label: 'Machines', icon: Server },
    { href: '/dashboard/clients', label: 'Clients', icon: Users },
    { href: '/dashboard/technicians', label: 'Techniciens', icon: UserCog },
    { href: '/dashboard/search', label: 'Recherche Manuels', icon: Search },
    { href: '/dashboard/diagnosis', label: 'Diagnostics', icon: Mic },
    { href: '/dashboard/quotes', label: 'Commandes (Parts)', icon: ShoppingCart },
    { href: '/dashboard/interventions', label: 'Interventions', icon: Clipboard },
    { href: '/dashboard/tickets', label: 'Tickets Support', icon: LifeBuoy },
];

export function MobileNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="md:hidden flex flex-col border-b bg-white dark:bg-slate-900 dark:border-slate-800">
            <div className="flex h-16 items-center justify-between px-4">
                <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-slate-100">EnviroJim</span>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 top-16 z-50 bg-white dark:bg-slate-900 p-4 space-y-4 overflow-y-auto">
                    <nav className="space-y-1">
                        {NAV_ITEMS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className="flex items-center gap-3 rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                <item.icon className="h-5 w-5" />
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                        <LogOutButton />
                    </div>
                </div>
            )}
        </div>
    );
}
