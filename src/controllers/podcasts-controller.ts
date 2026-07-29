import { IncomingMessage, Server, ServerResponse } from "http";
import serviceListEpisodes from "../services/list-episodes-service.js";
import serviceFilterEpisodes from "../services/filter-episodes-service.js";
import contentType from "../utils/http-content-type.js";
import property from "../utils/http-properties.js";
import { podcastTransferModel } from "../models/podcast-transfer-model.js";

async function getListEpisodes(
  resquest: IncomingMessage,
  response: ServerResponse,
) {
  const content: podcastTransferModel = await serviceListEpisodes();
  response.writeHead(content.statusCode, {
    [property.CONTENT_TYPE]: contentType.JSON,
  });
  response.end(JSON.stringify(content.body));
}

async function getFilterEpisodes(
  request: IncomingMessage,
  response: ServerResponse,
) {
  const content: podcastTransferModel = await serviceFilterEpisodes(
    request.url,
  );
  response.writeHead(content.statusCode, {
    [property.CONTENT_TYPE]: contentType.JSON,
  });
  response.end(JSON.stringify(content.body));
}

export { getListEpisodes, getFilterEpisodes };
