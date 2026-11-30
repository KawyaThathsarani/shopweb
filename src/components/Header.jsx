
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Search, ShoppingCart, X } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Header({ search, onSearch }) {

    const [searchOpen, setSearchOpen] = useState(false);
    const [searchText, setSearchText] = useState(search);

    useEffect(() => {
        setSearchText(search);
    }, [search]);

    function handleSearch(e) {
        onSearch(searchText.trim());
        setSearchOpen(false);

    document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
    });
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white">

        <nav className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-4 sm:px-6">

            <Link to="/">
            <h2 className="text-2xl font-bold text-black">
                Shop<span className="text-orange-400">Web.</span>
            </h2>
            </Link>

            <div className="flex items-center justify-center gap-3 whitespace-nowrap sm:gap-8">

            <Link
                to="/"
                className="text-xs font-medium hover:text-orange-400 sm:text-sm"
            >
            Home
            </Link>

            <a
                href="#products"
                className="text-xs font-medium hover:text-orange-400 sm:text-sm"
            >
            Products
            </a>

        </div>

        <div className="flex items-center justify-end gap-2">

            <button
            type="button"
            aria-expanded={searchOpen}
            aria-controls="header-search-panel"
            onClick={() => setSearchOpen(previous => !previous)}
            className="inline-flex rounded-lg p-2 hover:bg-orange-50"
            >
            {searchOpen ? (
                <X className="h-5 w-5" /> // icon changed to X
            ) : (
                <Search className="h-5 w-5" />
            )}
            </button>

            <Link
            to="/cart"
            className={buttonVariants({
                variant: "outline",
                size: "sm",
                className: "gap-2 whitespace-nowrap text-orange-400",
            })}
            >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
            </Link>

        </div>

        </nav>

        {searchOpen && (      // after search open functionality
        <div
            id="header-search-panel"
            className="border-t bg-white px-4 py-4 shadow-md"
        >
            <form
            onSubmit={handleSearch}
            className="mx-auto flex max-w-2xl items-center gap-2"
            >
            <Input
                type="search"
                placeholder="Search for products..."
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                className="h-11"
                autoFocus
            />

            <Button
                type="submit"
                className="h-11 bg-orange-400 hover:bg-orange-600"
            >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline">Search</span>
            </Button>

            </form>

        </div>

        )}

    </header>
    );
}

export default Header;
