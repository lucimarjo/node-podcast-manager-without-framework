import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { podcastModel } from "../models/podcast-model.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pathData = path.join(__dirname, "../repository/podcasts.json");

async function repositoryPodcast(
  podcastName?: string,
): Promise<podcastModel[]> {
  const language = "utf-8";

  const rawData = fs.readFileSync(pathData, language);
  let jsonFile = JSON.parse(rawData);

  if (podcastName) {
    jsonFile = jsonFile.filter(
      (podcast: podcastModel) => podcast.podcastName === podcastName,
    );
  }
  return jsonFile;
}
export default repositoryPodcast;
