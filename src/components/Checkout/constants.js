import i18n from "i18next";
import * as yup from "yup";

export const CHECKOUT_FORM_INITIAL_VALUES = {
  email: "",
  country: { code: "US", name: "United States" },
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  state: null,
  zipCode: "",
};

export const CHECKOUT_FORM_VALIDATION_SCHEMA = yup.object().shape({
  email: yup
    .string()
    .email(i18n.t("validations.emailInvalid"))
    .required(i18n.t("validations.emailRequired")),

  country: yup
    .object()
    .shape({
      name: yup.string().required(),
      code: yup.string().required(),
    })
    .nullable(),

  firstName: yup.string().required(i18n.t("validations.firstNameRequired")),

  lastName: yup.string().required(i18n.t("validations.lastNameRequired")),

  address: yup.string().required(i18n.t("validations.addressRequired")),

  apartment: yup.string().required(i18n.t("validations.apartmentRequired")),

  city: yup.string().required(i18n.t("validations.cityRequired")),

  state: yup
    .object()
    .shape({
      name: yup.string().required(),
      code: yup.string().required(),
    })
    .nullable()
    .required(i18n.t("validations.stateRequired")),

  zipCode: yup.number().required(i18n.t("validations.zipCodeRequired")),
});

export const CHECKOUT_LOCAL_STORAGE_KEY = "checkoutUserDetails";
