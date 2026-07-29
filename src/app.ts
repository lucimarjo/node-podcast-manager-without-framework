import * as http from "http";
import {
  getListEpisodes,
  getFilterEpisodes,
} from "./controllers/podcasts-controller.js";
import Routes from "./routes/routes.js";
import httpMethods from "./utils/http-methods.js";

async function app(
  request: http.IncomingMessage,
  response: http.ServerResponse,
) {
  //queryString
  const baseURL = request.url?.split("?")[0];

  if (request.method === httpMethods.GET && baseURL === Routes.LIST) {
    await getListEpisodes(request, response);
  } else if (request.method === httpMethods.GET && baseURL === Routes.FILTER) {
    await getFilterEpisodes(request, response);
  }
}
export default app;
