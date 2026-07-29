import repositoryPodcast from "../repository/podcasts-repository.js";
import { podcastTransferModel } from "../models/podcast-transfer-model.js";
import statusCode from "../utils/http-status-code.js";

async function serviceListEpisodes(): Promise<podcastTransferModel> {
  let responseFormat: podcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  const data = await repositoryPodcast();

  if (data) {
    responseFormat.statusCode = statusCode.OK;
  } else {
    responseFormat.statusCode = statusCode.NO_CONTENT;
  }
  responseFormat.body = data;
  return responseFormat;
}

export default serviceListEpisodes;
