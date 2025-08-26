import React from 'react'

const TopBar = () => {
    return (
        <div className="hidden lg:block bg-white">
            <div className="container mx-auto">
                <nav className="flex justify-center items-center gap-16 text-black text-base font-medium py-8">
                    {[
                        "Home",
                        "Categories",
                        "Men's",
                        "Women's",
                        "Accessories",
                        "Perfume",
                        "Blog",
                        "Hot offer"
                    ].map((label) => (
                        <a
                            key={label}
                            href="#"
                            className="relative top_bar_link hover:text-primary transition-colors duration-200"
                        >
                            {label}
                        </a>
                    ))}
                </nav>
            </div>
        </div>

    )
}

export default TopBar