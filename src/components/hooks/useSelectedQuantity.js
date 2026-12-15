import { paths } from "ramda";
import { shallow } from "zustand/shallow";

import useCartItemsStore from "../../stores/useCartItemsStore";

const useSelectedQuantity = slug => {
  const [selectedQuantity, setSelectedQuantity] = useCartItemsStore(
    paths([["cartItems", slug], ["setSelectedQuantity"]]),
    shallow
  );

  const updateSelectedQuantity = quantity =>
    setSelectedQuantity(slug, quantity);

  return {
    selectedQuantity,
    setSelectedQuantity: updateSelectedQuantity,
  };
};

export default useSelectedQuantity;
