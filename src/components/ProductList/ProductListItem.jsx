import { memo } from "react";

import { Typography } from "neetoui";
import { Link } from "react-router-dom";

import { AddToCart } from "../commons";

const ProductListItem = ({ imageUrl, name, offerPrice, slug }) => (
  <Link
    className="neeto-ui-border-black neeto-ui-rounded-xl flex w-48 flex-col items-center justify-between border p-4"
    to={`/products/${slug}`}
  >
    <img alt={name} className="h-32 w-full object-contain" src={imageUrl} />
    <Typography style="h5">{name}</Typography>
    <Typography style="body1">₹{offerPrice}</Typography>
    <AddToCart {...{ slug }} />
  </Link>
);

//export default ProductListItem;
export default memo(ProductListItem);
