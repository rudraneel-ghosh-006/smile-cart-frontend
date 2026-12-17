import { useState } from "react";

import { Search } from "neetoicons";
import { Input, NoData, Pagination } from "neetoui";
import { isEmpty, mergeLeft } from "ramda";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";

import { DEFAULT_PAGE_INDEX, DEFAULT_PAGE_SIZE } from "./constants";
import ProductListItem from "./ProductListItem";

import { useFetchProducts } from "../../hooks/reactQuery/useProductsApi";
import useFuncDebounce from "../../hooks/useFuncDebounce";
import useQueryParams from "../../hooks/useQueryParams";
import routes from "../../routes";
import { buildUrl, filterNonNull } from "../../utils/url";
import withTitle from "../../utils/withTitle";
import { Header, PageLoader } from "../commons";

const ProductList = () => {
  const queryParams = useQueryParams();

  const { page, pageSize, searchTerm = "" } = queryParams;

  const [searchKey, setSearchKey] = useState(searchTerm);

  const { t } = useTranslation();

  const history = useHistory();

  const productsParams = {
    searchTerm,
    page: Number(page) || DEFAULT_PAGE_INDEX,
    pageSize: Number(pageSize) || DEFAULT_PAGE_SIZE,
  };

  const {
    data: { products = [], totalProductsCount } = {},
    isLoading,
    isError,
  } = useFetchProducts(productsParams);

  const handlePageNavigation = page => {
    history.replace(
      buildUrl(
        routes.products.index,
        mergeLeft({ page, pageSize: DEFAULT_PAGE_SIZE }, queryParams)
      )
    );
  };

  const updateQueryParams = useFuncDebounce(value => {
    const params = {
      page: DEFAULT_PAGE_INDEX,
      pageSize: DEFAULT_PAGE_SIZE,
      searchTerm: value || null,
    };

    history.replace(buildUrl(routes.products.index, filterNonNull(params)));
  });

  if (isLoading) {
    return <PageLoader />;
  }

  let productListContent;

  if (isError) {
    productListContent = <NoData title={t("unableToFetchProducts")} />;
  } else if (isEmpty(products)) {
    productListContent = <NoData title={t("noProductsToShow")} />;
  } else {
    productListContent = (
      <div className="grid grid-cols-2 justify-items-center gap-y-8 p-4 md:grid-cols-3 md:grid-cols-3 lg:grid-cols-4">
        {products.map(product => (
          <ProductListItem key={product.slug} {...product} />
        ))}
      </div>
    );
  }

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
            onChange={event => {
              const { value } = event.target;

              updateQueryParams(value);
              setSearchKey(value);
            }}
          />
        }
      />
      {productListContent}
      <div className="mb-5 self-end">
        <Pagination
          count={totalProductsCount}
          navigate={handlePageNavigation}
          pageNo={Number(page) || DEFAULT_PAGE_INDEX}
          pageSize={Number(pageSize) || DEFAULT_PAGE_SIZE}
        />
      </div>
    </div>
  );
};

export default withTitle(ProductList);
