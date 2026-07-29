import repositoryPodcast from "../repository/podcasts-repository.js";
import { podcastTransferModel } from "../models/podcast-transfer-model.js";
import statusCode from "../utils/http-status-code.js";

async function serviceFilterEpisodes(
  podcastName: string | undefined,
): Promise<podcastTransferModel> {
  let responseFormat: podcastTransferModel = {
    statusCode: 0,
    body: [],
  };

  const queryString = podcastName?.split("?p=")[1] ?? "";
  const data = await repositoryPodcast(queryString);

  if (data.length !== 0) {
    responseFormat.statusCode = statusCode.OK;
  } else {
    responseFormat.statusCode = statusCode.NO_CONTENT;
  }
  responseFormat.body = data;

  return responseFormat;
}
export default serviceFilterEpisodes;
