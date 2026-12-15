import { useEffect, useState } from "react";

import { Search } from "neetoicons";
import { Input, NoData } from "neetoui";
import { isEmpty, without } from "ramda";

import ProductListItem from "./ProductListItem";

import productsApi from "../../apis/products";
import useDebounce from "../../hooks/useDebounce";
import { Header, PageLoader } from "../commons";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [isError, setIsError] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const debouncedSearchKey = useDebounce(searchKey);

  const toggleIsInCart = slug => {
    setCartItems(prevCartItems =>
      prevCartItems.includes(slug)
        ? without([slug], prevCartItems)
        : [slug, ...prevCartItems]
    );
  };

  const fetchProducts = async () => {
    try {
      setIsError(false);

      const { products } = await productsApi.fetch({
        searchTerm: debouncedSearchKey,
      });

      setProducts(products);
    } catch {
      setIsError(true);
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    fetchProducts();
  }, [debouncedSearchKey]);

  return (
    <div className="flex flex-col">
      <Header
        cartItemsCount={cartItems.length}
        shouldShowBackButton={false}
        title="Smile Cart"
        actionBlock={
          <Input
            placeholder="Search products..."
            prefix={<Search />}
            value={searchKey}
            onChange={event => setSearchKey(event.target.value)}
          />
        }
      />
      {isLoading ? (
        <PageLoader />
      ) : isError ? (
        <NoData title="Unable to fetch products" />
      ) : isEmpty(products) ? (
        <NoData title="No products to show" />
      ) : (
        <div className="grid grid-cols-2 justify-items-center gap-y-8 p-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map(product => (
            <ProductListItem
              key={product.slug}
              {...product}
              isInCart={cartItems.includes(product.slug)}
              toggleIsInCart={() => toggleIsInCart(product.slug)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
