
import Product from "./Product";
import { TextAnimate } from "@/components/ui/text-animate";
import { Button } from "@/components/ui/button";


function ProductGrid({ products, total, loading, error }) {

    return (
    <section className="products-area">

        <h1 className="mt-6 text-center">
            <TextAnimate animation="blurInUp" by="word">
            Our Products ..
            </TextAnimate>
        </h1>

        {!loading && !error && (
            <p className="mt-3 text-center text-sm text-slate-500">
            {total} matching products
            </p>
        )}

        {loading ? (

        <div className="product-list grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-label="Loading products....">

            {Array.from({ length: 8 }).map((_, index) => (

            <div
                key={index}
                className="animate-pulse rounded-2xl border bg-white p-4 shadow-sm"
            >
                <div className="h-40 rounded-xl bg-slate-100"></div>

                <div className="mt-4 h-4 w-3/4 rounded bg-slate-300"></div>

                <div className="mt-3 h-3 w-1/3 rounded bg-slate-300"></div>

                <div className="mt-4 h-5 w-1/3 rounded bg-slate-300"></div>

                <div className="mt-4 h-5 w-1/3 rounded bg-slate-300"></div>

            </div>

            ))}

        </div>

        ) : error ? (

            <p className="mt-8 text-center text-red-600">
            {error}
            </p>

        ) : products.length === 0 ? (

        <p className="mt-8 text-center text-slate-500">
            No matching products found.
        </p>

        ) : (

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {products.map(item => (

            <Product
                key={item.id}
                id={item.id}
                name={item.title}
                price={item.price}
                image={item.thumbnail}
                category={item.category}
            />

            ))}

        </div>

        )}

    </section>
    );
}

export default ProductGrid;
