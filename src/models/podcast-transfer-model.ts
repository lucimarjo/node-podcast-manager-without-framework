import { podcastModel } from "./podcast-model.js";

export interface podcastTransferModel {
  statusCode: number;
  body: podcastModel[];
}
