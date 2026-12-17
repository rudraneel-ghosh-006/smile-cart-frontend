import { memo } from "react";

import { Left } from "neetoicons";
import { Typography } from "neetoui";
import { keys } from "ramda";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { Link, useHistory } from "react-router-dom";

import routes from "../../routes";
import useCartItemsStore from "../../stores/useCartItemsStore";

const Header = ({ title, shouldShowBackButton = true, actionBlock }) => {
  const history = useHistory();

  const cartItemsCount = useCartItemsStore(
    store => keys(store.cartItems).length
  );

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          {shouldShowBackButton && (
            <Left
              className="cursor-pointer"
              size={24}
              onClick={() => history.goBack()}
            />
          )}
          <Typography style="h2">{title}</Typography>
        </div>
        <div className="flex items-end space-x-4">
          {actionBlock}
          <div className="flex flex-col items-center">
            {cartItemsCount > 0 && (
              <span className="min-w-5 flex h-5 items-center justify-center rounded-full border px-1 text-xs">
                {cartItemsCount}
              </span>
            )}
            <Link to={routes.cart}>
              <AiOutlineShoppingCart size="2rem" />
            </Link>
          </div>
        </div>
      </div>
      <hr />
    </div>
  );
};

export default memo(Header);
