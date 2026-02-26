export interface Animal {
  id: string;
  name: string;
  species: "강아지" | "고양이" | "소동물" | "파충류" | "조류";
  breed: string;
  age: string;
  gender: "남" | "여";
  weight: string;
  neutered: boolean;
  personality: string[];
  personalityScores: {
    energy: number;
    friendliness: number;
    trainability: number;
  };
  vaccinations: string[];
  imageUrl: string;
  thumbnails: string[];
  shelter: {
    name: string;
    address: string;
    phone: string;
  };
  description: string;
}

export interface Volunteer {
  id: string;
  shelterName: string;
  date: string;
  time: string;
  address: string;
  spotsLeft: number;
  description: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  requirement: number;
  unlocked: boolean;
}

export type UserLevel = {
  level: number;
  name: string;
  icon: string;
  minCount: number;
  maxCount: number;
};
