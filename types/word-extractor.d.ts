declare module "word-extractor" {
  type ExtractedDocument = {
    getBody(): string;
  };

  export default class WordExtractor {
    extract(source: Buffer): Promise<ExtractedDocument>;
  }
}
