import { useEffect, useState } from "react";

import i18n from "i18next";
import { Left } from "neetoicons";
import { Button, Typography } from "neetoui";
import { useTranslation } from "react-i18next";
import { useHistory, useParams } from "react-router-dom";

import Carousel from "./Carousel";

import productsApi from "../../apis/products";
import routes from "../../routes";
import withTitle from "../../utils/withTitle";
import { AddToCart, Header, PageLoader, PageNotFound } from "../commons";
import useSelectedQuantity from "../hooks/useSelectedQuantity";

const Product = () => {
  const { slug } = useParams();
  const history = useHistory();

  const { t } = useTranslation();

  const { selectedQuantity, setSelectedQuantity } = useSelectedQuantity(slug);

  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchProduct = async () => {
    try {
      const product = await productsApi.show(slug);

      const updatedProduct = {
        ...product,
        imageUrls:
          product.imageUrls?.length > 0
            ? product.imageUrls
            : product.imageUrl
            ? [product.imageUrl]
            : [],
      };

      setProduct(updatedProduct);
    } catch (error) {
      console.error("Error fetching product:", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    setIsLoading(true);
    setIsError(false);
    fetchProduct();
  }, [slug]);

  if (isLoading) {
    return <PageLoader />;
  }

  if (isError) {
    return <PageNotFound />;
  }

  const { name, mrp, offerPrice, imageUrls, availableQuantity } = product;

  const discountPercentage = mrp
    ? (((mrp - offerPrice) / mrp) * 100).toFixed(0)
    : 0;

  return (
    <div className="flex flex-col">
      <Header title={name} />
      <div className="m-2">
        <div className="flex items-center">
          <Left
            className="mr-6 cursor-pointer"
            onClick={() => history.goBack()}
          />
          <Typography style="h1" weight="semibold">
            {name}
          </Typography>
        </div>
        <hr className="neeto-ui-bg-black h-1" />
      </div>
      <div className="flex flex-col items-center justify-center p-6">
        <Carousel imageUrls={imageUrls} title={name} />
        <div className="mt-6 flex flex-col items-center gap-2">
          <Typography style="h2" weight="semibold">
            {name}
          </Typography>
          <Typography>{t("mrp", { mrp })}</Typography>
          <Typography weight="semibold">
            {t("offerPrice", { offerPrice })}
          </Typography>
          <Typography>{t("discountRate", { discountPercentage })}</Typography>
          <div className="flex space-x-10">
            <AddToCart {...{ availableQuantity, slug }} />
            <Button
              className="bg-neutral-800 hover:bg-neutral-950"
              label={t("buyNow")}
              size="large"
              to={routes.checkout}
              onClick={() => setSelectedQuantity(selectedQuantity || 1)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default withTitle(Product, i18n.t("product"));
