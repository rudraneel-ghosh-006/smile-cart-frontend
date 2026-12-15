import { useEffect, useState } from "react";

import { Search } from "neetoicons";
import { Input, NoData } from "neetoui";
import { isEmpty } from "ramda";
import { useTranslation } from "react-i18next";

import ProductListItem from "./ProductListItem";

import productsApi from "../../apis/products";
import useDebounce from "../../hooks/useDebounce";
import withTitle from "../../utils/withTitle";
import { Header, PageLoader } from "../commons";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchKey, setSearchKey] = useState("");
  const [isError, setIsError] = useState(false);

  const { t } = useTranslation();

  const debouncedSearchKey = useDebounce(searchKey);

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
        shouldShowBackButton={false}
        title={t("title")}
        actionBlock={
          <Input
            placeholder={t("searchProducts")}
            prefix={<Search />}
            value={searchKey}
            onChange={event => setSearchKey(event.target.value)}
          />
        }
      />
      {isLoading ? (
        <PageLoader />
      ) : isError ? (
        <NoData title={t("unableToFetchProducts")} />
      ) : isEmpty(products) ? (
        <NoData title={t("noProductsToShow")} />
      ) : (
        <div className="grid grid-cols-2 justify-items-center gap-y-8 p-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map(product => (
            <ProductListItem key={product.slug} {...product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default withTitle(ProductList);
