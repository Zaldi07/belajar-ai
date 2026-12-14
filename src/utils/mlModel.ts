import { TRASH_CATALOG, type TrashCategory, type TrashItem } from "../data/learningData";

export interface PredictionResult {
  predictedBin: TrashCategory;
  hasKnowledge: boolean;
  probOrganik: number;
  probAnorganik: number;
  confidence: number;
}

export interface EvaluatedItem {
  item: TrashItem;
  pred: PredictionResult;
  isRight: boolean;
}

export interface EvaluationReport {
  accuracy: number;
  avgConfidence: number;
  items: EvaluatedItem[];
}

export class TrashMLModel {
  totalTrained = 0;
  classCounts: Record<TrashCategory, number> = { organik: 0, anorganik: 0 };
  featureCounts: Record<TrashCategory, Record<string, number>> = {
    organik: {},
    anorganik: {},
  };

  reset() {
    this.totalTrained = 0;
    this.classCounts = { organik: 0, anorganik: 0 };
    this.featureCounts = { organik: {}, anorganik: {} };
  }

  train(catalogItem: TrashItem, chosenBin: TrashCategory) {
    this.totalTrained += 1;
    this.classCounts[chosenBin] += 1;

    catalogItem.features.forEach((feat) => {
      const w = feat.startsWith("obj_") ? 1.7 : 1.0;
      this.featureCounts[chosenBin][feat] =
        (this.featureCounts[chosenBin][feat] || 0) + w;
    });
  }

  predict(catalogItem: TrashItem): PredictionResult {
    if (this.totalTrained === 0) {
      return {
        predictedBin: "organik",
        hasKnowledge: false,
        probOrganik: 0.5,
        probAnorganik: 0.5,
        confidence: 50,
      };
    }

    let scoreOrg =
      ((this.classCounts.organik + 0.7) / (this.totalTrained + 1.4)) * 0.65;
    let scoreAno =
      ((this.classCounts.anorganik + 0.7) / (this.totalTrained + 1.4)) * 0.65;

    catalogItem.features.forEach((feat) => {
      scoreOrg += (this.featureCounts.organik[feat] || 0) * 0.55;
      scoreAno += (this.featureCounts.anorganik[feat] || 0) * 0.55;
    });

    const pOrg = 1 / (1 + Math.exp(-(scoreOrg - scoreAno) * 1.15));
    const pAno = 1 - pOrg;
    const predictedBin: TrashCategory = pOrg >= pAno ? "organik" : "anorganik";
    const confidence = Math.min(
      98,
      Math.max(51, Math.round(Math.max(pOrg, pAno) * 100))
    );

    return {
      predictedBin,
      hasKnowledge: true,
      probOrganik: pOrg,
      probAnorganik: pAno,
      confidence,
    };
  }

  evaluateAll(): EvaluationReport {
    let right = 0;
    let confSum = 0;
    const items = TRASH_CATALOG.map((item) => {
      const pred = this.predict(item);
      const isRight =
        this.totalTrained > 0 && pred.predictedBin === item.category;
      if (isRight) right += 1;
      confSum += pred.confidence;
      return { item, pred, isRight };
    });

    return {
      accuracy: Math.round((right / TRASH_CATALOG.length) * 100),
      avgConfidence: Math.round(confSum / TRASH_CATALOG.length),
      items,
    };
  }
}
