import { useRef } from "react";

import { Input, Button, Toastr } from "neetoui";
import { useTranslation } from "react-i18next";

import TooltipWrapper from "./TooltipWrapper";

import { useShowProduct } from "../../hooks/reactQuery/useProductsApi";
import { VALID_COUNT_REGEX } from "../constants";
import useSelectedQuantity from "../hooks/useSelectedQuantity";

const ProductQuantity = ({ slug }) => {
  const { t } = useTranslation();

  const { selectedQuantity, setSelectedQuantity } = useSelectedQuantity(slug);

  const countInputFocus = useRef(null);

  const { data: product = {} } = useShowProduct(slug);

  const { availableQuantity } = product;

  const parsedSelectedQuantity = parseInt(selectedQuantity, 10) || 0;

  const isNotValidQuantity = parsedSelectedQuantity >= availableQuantity;

  const handleSetCount = event => {
    const { value } = event.target;
    const isNotValidInputQuantity = parseInt(value, 10) > availableQuantity;

    if (isNotValidInputQuantity) {
      Toastr.error(t("error.quantityLimit", { count: availableQuantity }), {
        autoClose: 2000,
      });

      setSelectedQuantity(availableQuantity);
      countInputFocus.current.blur();
    } else if (VALID_COUNT_REGEX.test(value)) {
      setSelectedQuantity(value);
    }
  };

  const preventNavigation = event => {
    event.stopPropagation();
    event.preventDefault();
  };

  return (
    <div className="neeto-ui-border-black neeto-ui-rounded inline-flex flex-row items-center border">
      <Button
        className="focus-within:ring-0"
        label="-"
        style="text"
        onClick={event => {
          preventNavigation(event);
          setSelectedQuantity(parsedSelectedQuantity - 1);
        }}
      />
      <Input
        nakedInput
        className="ml-2"
        contentSize="2"
        ref={countInputFocus}
        value={selectedQuantity}
        onChange={handleSetCount}
        onClick={preventNavigation}
      />
      <TooltipWrapper
        content={t("reachedMaximumUnits")}
        position="top"
        showTooltip={isNotValidQuantity}
      >
        <Button
          className="focus-within:ring-0"
          disabled={isNotValidQuantity}
          label="+"
          style="text"
          onClick={event => {
            preventNavigation(event);
            setSelectedQuantity(parsedSelectedQuantity + 1);
          }}
        />
      </TooltipWrapper>
    </div>
  );
};

export default ProductQuantity;
