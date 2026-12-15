import {
  keysToCamelCase,
  serializeKeysToSnakeCase,
} from "@bigbinary/neeto-cist";
import axios from "axios";
import { evolve } from "ramda";

const transformResponseKeysToCamelCase = response =>
  keysToCamelCase(response.data);

const requestInterceptors = () => {
  axios.interceptors.request.use(request =>
    evolve({
      params: serializeKeysToSnakeCase,
      data: serializeKeysToSnakeCase,
    })(request)
  );
};

const responseInterceptors = () => {
  axios.interceptors.response.use(transformResponseKeysToCamelCase);
};

const setHttpHeaders = () => {
  axios.defaults.headers.common["Accept"] = "application/json";
  axios.defaults.headers.common["Content-Type"] = "application/json";
};

const setBaseURL = () => {
  axios.defaults.baseURL =
    "https://smile-cart-backend-staging.neetodeployapp.com";
};

const initializeAxios = () => {
  setBaseURL();
  setHttpHeaders();
  requestInterceptors();
  responseInterceptors();
};

export default initializeAxios;
